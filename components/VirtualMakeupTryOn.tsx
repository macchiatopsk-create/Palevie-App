"use client";
import SkinToneSwatches from "./SkinToneSwatches";
import { isSocialInAppBrowser } from "@/lib/browserTelemetry";
import { useCallback, useEffect, useEffectEvent, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { FaceLandmarker, NormalizedLandmark } from "@mediapipe/tasks-vision";
import type { CatalogProduct } from "@/lib/types";
import {makeupTryOnArea,type MakeupTryOnArea} from "@/lib/tryOnEligibility";
import {shopPurchaseOffers} from "@/lib/shopEligibility";
import {hasDocumentedSwatch} from "@/lib/colorDiscovery";
import {isClearGloss,shadeEvidence,shadeEvidenceLabel} from "@/lib/shadeEvidence";
import { getVisitorId, track } from "@/lib/analytics";
import {assessTryOnLighting,type LightingState} from "@/lib/tryOnLighting";
import styles from "./VirtualMakeupTryOn.module.css";

type Area = MakeupTryOnArea;
type Selected = Partial<Record<Area, CatalogProduct>>;
type Point = Pick<NormalizedLandmark, "x"|"y">;
const labels:Record<Area,string>={lip:"Lips",blush:"Cheeks",eyeshadow:"Eyes",highlighter:"Glow",cushion:"Base",concealer:"Conceal"};
const areas:Area[]=["lip","blush","eyeshadow","highlighter","cushion","concealer"];
const isArea=makeupTryOnArea;
const contourOuter=[61,40,37,0,267,270,291,321,314,17,84,91];
const contourInner=[78,95,88,178,87,14,317,402,318,324,308,415,310,311,312,13,82,81,80,191];
function rgb(hex:string) {
  const val=hex.match(/^#?([\da-f]{6})$/i)?.[1]??"BA7692";
  return [0,2,4].map(i=>parseInt(val.substring(i,i+2),16));
}
function paintPolygon(ctx:CanvasRenderingContext2D, points:Point[], indices:number[],w:number,h:number,close=true){
  if(indices.some(i=>!points[i]))return false;
  indices.forEach((i,n)=>{const p=points[i];if(n===0)ctx.moveTo(p.x*w,p.y*h);else ctx.lineTo(p.x*w,p.y*h);});
  if(close)ctx.closePath();
  return true;
}
function drawLip(ctx:CanvasRenderingContext2D, pts:Point[], w:number,h:number,hex:string,intensity:number){
  ctx.save();
  ctx.beginPath();if(!paintPolygon(ctx,pts,contourOuter,w,h)){ctx.restore();return;}
  ctx.fillStyle="rgba("+rgb(hex).join(",")+","+(0.38*intensity).toFixed(3)+")";
  ctx.fill();
  // Preserve natural mouth opening and teeth by removing the interior.
  ctx.globalCompositeOperation="destination-out";
  ctx.beginPath();if(paintPolygon(ctx,pts,contourInner,w,h))ctx.fill();
  ctx.restore();
}
/** Soft cheek placement follows face geometry instead of a fixed circular stamp. */
function drawBlush(ctx:CanvasRenderingContext2D,pts:Point[],w:number,h:number,hex:string,intensity:number){
  if([205,425,234,454,168,152,93,323].some(i=>!pts[i]))return;
  const [r,g,b]=rgb(hex);
  const faceWidth=Math.abs(pts[454].x-pts[234].x)*w;
  const faceHeight=Math.abs(pts[152].y-pts[168].y)*h;
  const blur=Math.max(3,Math.min(12,faceWidth*0.018));
  for(const cheek of [{idx:205,edge:234,sign:-1},{idx:425,edge:454,sign:1}]){
    const base=pts[cheek.idx],edge=pts[cheek.edge];
    const x=(base.x*0.73+edge.x*0.27)*w;
    const y=base.y*h-faceHeight*0.055;
    const rx=Math.max(9,faceWidth*0.195),ry=Math.max(7,faceHeight*0.090);
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(cheek.sign*-0.22);
    ctx.filter=`blur(${blur}px)`;
    // Radial alpha ensures cheek edges fade into the natural skin texture.
    ctx.scale(1,ry/rx);
    const grd=ctx.createRadialGradient(0,0,rx*0.04,0,0,rx);
    grd.addColorStop(0,`rgba(${r},${g},${b},${(0.72*intensity).toFixed(3)})`);
    grd.addColorStop(0.46,`rgba(${r},${g},${b},${(0.39*intensity).toFixed(3)})`);
    grd.addColorStop(1,`rgba(${r},${g},${b},0)`);
    ctx.fillStyle=grd;ctx.beginPath();ctx.arc(0,0,rx,0,2*Math.PI);ctx.fill();ctx.restore();
  }
}
/** Lid shadows follow each upper lash arc; feathered edges avoid polygon stickers. */
function drawEye(ctx:CanvasRenderingContext2D,pts:Point[],w:number,h:number,hex:string,intensity:number){
  const [r,g,b]=rgb(hex);
  // Draw only on the skin ABOVE the upper lash line, never across the eye.
  // Upper lid mesh arcs and brow landmarks follow face rotation and expression.
  const eyes=[
    {lid:[33,160,159,158,133],brow:[70,63,105,66,107]},
    {lid:[263,387,386,385,362],brow:[300,293,334,296,336]},
  ];
  for(const eye of eyes){
    if([...eye.lid,...eye.brow].some(i=>!pts[i]))continue;
    const lid=eye.lid.map(i=>({x:pts[i].x*w,y:pts[i].y*h}));
    const brows=eye.brow.map(i=>({x:pts[i].x*w,y:pts[i].y*h}));
    const span=Math.hypot(lid[4].x-lid[0].x,lid[4].y-lid[0].y);
    if(span<12)continue;
    const lashY=lid.reduce((v,p)=>v+p.y,0)/lid.length;
    const browY=brows.reduce((v,p)=>v+p.y,0)/brows.length;
    // In image coordinates smaller y is higher. Invalid/turned faces skip paint.
    const actualGap=lashY-browY;
    if(actualGap<span*.09)continue;
    const gap=Math.min(actualGap,span*.60);
    const rise=gap*.56;
    const edge=gap*.14;
    const top=lid.map(p=>({x:p.x,y:p.y-rise}));
    const bottom=lid.map(p=>({x:p.x,y:p.y-edge}));
    const feather=Math.max(.8,Math.min(3,span*.025));
    ctx.save();
    ctx.filter=`blur(${feather}px)`;
    ctx.beginPath();
    bottom.forEach((p,i)=>i===0?ctx.moveTo(p.x,p.y):ctx.lineTo(p.x,p.y));
    [...top].reverse().forEach(p=>ctx.lineTo(p.x,p.y));
    ctx.closePath();
    // Feather sideways while keeping the pigment above the eyelashes.
    const gradient=ctx.createLinearGradient(0,lashY-rise,0,lashY);
    gradient.addColorStop(0,`rgba(${r},${g},${b},0)`);
    gradient.addColorStop(.38,`rgba(${r},${g},${b},${(.60*intensity).toFixed(3)})`);
    gradient.addColorStop(.72,`rgba(${r},${g},${b},${(.48*intensity).toFixed(3)})`);
    gradient.addColorStop(1,`rgba(${r},${g},${b},0)`);
    ctx.fillStyle=gradient;
    ctx.fill();
    ctx.restore();
  }
}
/** A restrained illustrated complexion tint — not a foundation shade match.
 * Soft patches avoid painting the eyes, hair or mouth with a solid face oval.
 */
function drawComplexion(ctx:CanvasRenderingContext2D,pts:Point[],w:number,h:number,hex:string,intensity:number){
  if([10,152,234,454,205,425,168].some(i=>!pts[i]))return;
  const [r,g,b]=rgb(hex);
  const faceWidth=Math.abs(pts[454].x-pts[234].x)*w;
  const faceHeight=Math.abs(pts[152].y-pts[10].y)*h;
  if(faceWidth<20||faceHeight<20)return;
  const paint=(x:number,y:number,rx:number,ry:number,opacity:number)=>{
    ctx.save();ctx.translate(x,y);ctx.scale(1,ry/rx);
    const gradient=ctx.createRadialGradient(0,0,0,0,0,rx);
    gradient.addColorStop(0,`rgba(${r},${g},${b},${(opacity*intensity).toFixed(3)})`);
    gradient.addColorStop(.6,`rgba(${r},${g},${b},${(opacity*.54*intensity).toFixed(3)})`);
    gradient.addColorStop(1,`rgba(${r},${g},${b},0)`);
    ctx.fillStyle=gradient;ctx.beginPath();ctx.arc(0,0,rx,0,Math.PI*2);ctx.fill();ctx.restore();
  };
  for(const i of [205,425])paint(pts[i].x*w,pts[i].y*h,faceWidth*.22,faceHeight*.16,.23);
  paint(pts[168].x*w,(pts[10].y*.58+pts[168].y*.42)*h,faceWidth*.26,faceHeight*.13,.13);
}
function drawHighlight(ctx:CanvasRenderingContext2D,pts:Point[],w:number,h:number,hex:string,intensity:number){
  if([205,425,168,234,454,10,152].some(i=>!pts[i]))return;
  const [r,g,b]=rgb(hex);
  const faceWidth=Math.abs(pts[454].x-pts[234].x)*w;
  const faceHeight=Math.abs(pts[152].y-pts[10].y)*h;
  if(faceWidth<20||faceHeight<20)return;
  const glow=(x:number,y:number,rx:number,ry:number)=>{
    ctx.save();ctx.translate(x,y);ctx.scale(1,ry/rx);
    const gradient=ctx.createRadialGradient(0,0,0,0,0,rx);
    gradient.addColorStop(0,`rgba(${r},${g},${b},${(.36*intensity).toFixed(3)})`);
    gradient.addColorStop(.35,`rgba(${r},${g},${b},${(.19*intensity).toFixed(3)})`);
    gradient.addColorStop(1,`rgba(${r},${g},${b},0)`);
    ctx.fillStyle=gradient;ctx.beginPath();ctx.arc(0,0,rx,0,Math.PI*2);ctx.fill();ctx.restore();
  };
  for(const i of [205,425])glow(pts[i].x*w,pts[i].y*h-faceHeight*.05,faceWidth*.19,faceHeight*.065);
  glow(pts[168].x*w,pts[168].y*h,faceWidth*.042,faceHeight*.12);
}

/** Lightweight under-eye patch illustration, not skin-color identification.
 * Uses eye and face landmarks; fades before eyelids, lashes or cheeks.
 */
function drawConcealer(ctx:CanvasRenderingContext2D,pts:Point[],w:number,h:number,hex:string,intensity:number){
  if([145,374,234,454,10,152].some(i=>!pts[i]))return;
  const [r,g,b]=rgb(hex),fw=Math.abs(pts[454].x-pts[234].x)*w,fh=Math.abs(pts[152].y-pts[10].y)*h;
  if(fw<20||fh<20)return;
  for(const index of [145,374]){
    const p=pts[index],x=p.x*w,y=p.y*h+fh*.034;
    const rx=Math.max(6,fw*.13),ry=Math.max(4,fh*.055);
    ctx.save();ctx.translate(x,y);ctx.scale(1,ry/rx);
    const gradient=ctx.createRadialGradient(0,0,0,0,0,rx);
    gradient.addColorStop(0,`rgba(${r},${g},${b},${(.32*intensity).toFixed(3)})`);
    gradient.addColorStop(.56,`rgba(${r},${g},${b},${(.16*intensity).toFixed(3)})`);
    gradient.addColorStop(1,`rgba(${r},${g},${b},0)`);
    ctx.fillStyle=gradient;ctx.beginPath();ctx.arc(0,0,rx,0,2*Math.PI);ctx.fill();ctx.restore();
  }
}

/** No invented pigment for officially clear gloss/oil shade variants.
 * Add a tiny light reflection only; not a physical gloss simulation.
 */
function drawClearGloss(ctx:CanvasRenderingContext2D,pts:Point[],w:number,h:number,intensity:number){
  if([61,291,0,17].some(i=>!pts[i]))return;
  const left=pts[61],right=pts[291],top=pts[0],bottom=pts[17];
  const lipWidth=Math.hypot((right.x-left.x)*w,(right.y-left.y)*h);
  if(lipWidth<9)return;
  ctx.save();
  ctx.strokeStyle=`rgba(255,255,255,${(.30*Math.min(1,intensity)).toFixed(3)})`;
  ctx.lineWidth=Math.max(.9,lipWidth*.022);
  ctx.lineCap="round";ctx.beginPath();
  ctx.moveTo((left.x*.63+top.x*.37)*w,(left.y*.63+top.y*.37)*h);
  ctx.quadraticCurveTo(top.x*w,top.y*h-lipWidth*.035,(top.x*.40+right.x*.60)*w,(top.y*.40+right.y*.60)*h);
  ctx.stroke();ctx.restore();
}

function renderFace(ctx:CanvasRenderingContext2D, pts:Point[],w:number,h:number,selected:Selected,intensity:number,presetStrength:number) {
  ctx.clearRect(0,0,w,h);
  const eye=selected.eyeshadow?.colorHex,blush=selected.blush?.colorHex,lip=selected.lip?.colorHex;
  const highlight=selected.highlighter?.colorHex,base=selected.cushion?.colorHex,concealer=selected.concealer?.colorHex;
  if(base)drawComplexion(ctx,pts,w,h,base,Math.min(1,intensity*presetStrength));
  if(concealer)drawConcealer(ctx,pts,w,h,concealer,Math.min(1,intensity*presetStrength));
  if(blush)drawBlush(ctx,pts,w,h,blush,Math.min(1.5,intensity*presetStrength));
  if(eye)drawEye(ctx,pts,w,h,eye,Math.min(1.5,intensity*presetStrength));
  if(highlight)drawHighlight(ctx,pts,w,h,highlight,Math.min(1.5,intensity*presetStrength));
  if(selected.lip&&isClearGloss(selected.lip)){
    drawClearGloss(ctx,pts,w,h,intensity*presetStrength);
  } else if(lip){
    // Conceptual glossy tints are lighter than matte lipstick pigments.
    const sheer=selected.lip?.subcategory==="gloss";
    const pearl=selected.lip?.name.endsWith(" · Pearl") || selected.lip?.name.endsWith(" · Ice");
    drawLip(ctx,pts,w,h,lip,Math.min(1.3,intensity*presetStrength)*(pearl?0.30:sheer?0.55:1));
  }
}

export default function VirtualMakeupTryOn({
  initialProduct,products,onClose,
}: {initialProduct:CatalogProduct;products:CatalogProduct[];onClose:()=>void}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const closeOnEscape = useEffectEvent(onClose);

  useEffect(() => {
    const opener = document.activeElement;
    closeRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeOnEscape();
        return;
      }
      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;
      const controls = Array.from(dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]',
      )).filter(control => control.tabIndex >= 0 && control.getClientRects().length > 0);
      const first = controls[0];
      const last = controls.at(-1);
      const active = document.activeElement;
      if (!dialog.contains(active) || (event.shiftKey ? active === first : active === last)) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, []);
  const initialArea=isArea(initialProduct)??"lip";
  const [active,setActive]=useState<Area>(initialArea);
  const [selected,setSelected]=useState<Selected>({[initialArea]:initialProduct});
  const [status,setStatus]=useState<"idle"|"loading"|"live"|"error">("idle");
  const [message,setMessage]=useState("");
  const [socialBrowser, setSocialBrowser] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "manual">("idle");
  useEffect(() => setSocialBrowser(isSocialInAppBrowser(navigator.userAgent)), []);

  async function copyPageLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopyState("copied");
    } catch {
      setCopyState("manual");
    }
  }
  const [strength,setStrength]=useState(85);
  const [preset,setPreset]=useState<"soft"|"natural"|"bold">("natural");
  const [before,setBefore]=useState(false);
  const [filter,setFilter]=useState("");
  const [brandOnly,setBrandOnly]=useState(false);
  const [detected,setDetected]=useState(false);
  const [lighting,setLighting]=useState<LightingState>("unavailable");
  const videoRef=useRef<HTMLVideoElement>(null);
  const canvasRef=useRef<HTMLCanvasElement>(null);
  const modelRef=useRef<FaceLandmarker|null>(null);
  const streamRef=useRef<MediaStream|null>(null);
  const rafRef=useRef(0);
  const aliveRef=useRef(true);
  const selectedRef=useRef(selected);
  const strengthRef=useRef(strength/100);
  const beforeRef=useRef(before);
  const presetRef=useRef(1);
  const visibleRef=useRef(true);
  const lastVideoTime=useRef(-1);
  // Only a low-resolution scratch buffer, never stored, uploaded or logged.
  const lightingCanvasRef=useRef<HTMLCanvasElement|null>(null);
  const lastLightingAtRef=useRef(0);
  const lightingHistoryRef=useRef<LightingState[]>([]);
  const lightingStateRef=useRef<LightingState>("unavailable");
  useEffect(()=>{selectedRef.current=selected;},[selected]);
  useEffect(()=>{strengthRef.current=strength/100;},[strength]);
  useEffect(()=>{beforeRef.current=before;},[before]);
  useEffect(()=>{presetRef.current=preset==="soft"?.45:preset==="bold"?1.35:1;},[preset]);
  useEffect(()=>{document.body.classList.add("ms-open"); track("virtual_tryon_opened",{product:initialProduct.id,area:initialArea}); return()=>document.body.classList.remove("ms-open");},[initialProduct.id,initialArea]);

  const stop=useCallback(()=>{
    cancelAnimationFrame(rafRef.current);
    streamRef.current?.getTracks().forEach(t=>t.stop());streamRef.current=null;
    modelRef.current?.close();modelRef.current=null;
    const video=videoRef.current;if(video){video.pause();video.srcObject=null;}
    canvasRef.current?.getContext("2d")?.clearRect(0,0,canvasRef.current.width,canvasRef.current.height);
    // Drop every camera pixel and any quality signal on stop/unmount.
    if(lightingCanvasRef.current){
      // Resize-to-zero clears the full GPU/scratch image even before GC.
      lightingCanvasRef.current.width=0;lightingCanvasRef.current.height=0;
    }
    lightingCanvasRef.current=null;lightingHistoryRef.current=[];lastLightingAtRef.current=0;
    lightingStateRef.current="unavailable";
    if(aliveRef.current)setLighting("unavailable");
  },[]);
  useEffect(() => {
    aliveRef.current = true;
    return () => { aliveRef.current = false; stop(); };
  }, [stop]);

  const tick=useCallback(()=>{
    if(!aliveRef.current)return;
    const video=videoRef.current,canvas=canvasRef.current,detector=modelRef.current;
    if(video && canvas && detector && video.readyState>=2 && !video.paused && visibleRef.current){
      const width=video.videoWidth,height=video.videoHeight;
      if(width>0&&height>0) {
        if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
        const ctx=canvas.getContext("2d");
        if(ctx&&video.currentTime!==lastVideoTime.current){
          lastVideoTime.current=video.currentTime;
          try{
            const now=performance.now();
            const result=detector.detectForVideo(video,now);
            const face=result.faceLandmarks?.[0];
            ctx.clearRect(0,0,width,height);
            if(face&&!beforeRef.current)renderFace(ctx,face,width,height,selectedRef.current,strengthRef.current,presetRef.current);
            setDetected(Boolean(face));
            // Sample ONLY the original video, never the already-painted canvas.
            // Limit scratch readback to once per ~1.1s to preserve mobile FPS.
            if(!face){
              lightingHistoryRef.current=[];
              if(lightingStateRef.current!=="unavailable"){
                lightingStateRef.current="unavailable";setLighting("unavailable");
              }
            }else if(now-lastLightingAtRef.current>=1100){
              lastLightingAtRef.current=now;
              let assessment:LightingState="unavailable";
              try{
                const sample=lightingCanvasRef.current??document.createElement("canvas");
                lightingCanvasRef.current=sample;
                const sw=192,sh=Math.max(64,Math.round(192*height/width));
                if(sample.width!==sw)sample.width=sw;
                if(sample.height!==sh)sample.height=sh;
                const sampleContext=sample.getContext("2d",{willReadFrequently:true});
                if(sampleContext){
                  sampleContext.drawImage(video,0,0,sw,sh);
                  assessment=assessTryOnLighting(sampleContext.getImageData(0,0,sw,sh),face);
                }
              }catch{/* Readback unsupported: omit lighting claims, keep the mirror. */}
              const history=lightingHistoryRef.current;
              history.push(assessment);if(history.length>2)history.shift();
              // Two consecutive readings prevent one-frame false alarms.
              if(history.length===2&&history[0]===history[1]&&lightingStateRef.current!==assessment){
                lightingStateRef.current=assessment;setLighting(assessment);
              }
            }
          }catch{ /* transient background/video frame; keep camera working */ }
        }
      }
    }
    rafRef.current=requestAnimationFrame(tick);
  },[]);

  const cameraFailed = (reason: string, explanation: string) => {
    stop();
    if (aliveRef.current) {
      setStatus("error");
      setMessage(explanation);
      track("virtual_tryon_error", { reason });
    }
  };

  const start=async()=>{
    if(status==="loading"||status==="live")return;
    setStatus("loading");setMessage("");
    try {
      if(!navigator.mediaDevices?.getUserMedia)throw new Error("Camera is not supported in this browser.");
      const stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:"user",width:{ideal:720},height:{ideal:960}}});
      if(!aliveRef.current){stream.getTracks().forEach(t=>t.stop());return;}
      streamRef.current=stream;
      const video=videoRef.current;
      if(!video)throw new Error("Preview is not ready.");
      video.srcObject=stream;
      await video.play();
      // Model weights and WASM are fetched; actual camera frames remain in this browser.
      const {FaceLandmarker,FilesetResolver}=await import("@mediapipe/tasks-vision");
      const vision=await FilesetResolver.forVisionTasks("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.32/wasm");
      const config={baseOptions:{modelAssetPath:"https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task"},runningMode:"VIDEO" as const,numFaces:1,minFaceDetectionConfidence:0.5,minTrackingConfidence:0.5};
      let detector:FaceLandmarker;
      try{detector=await FaceLandmarker.createFromOptions(vision,{...config,baseOptions:{...config.baseOptions,delegate:"GPU"}});}
      catch{detector=await FaceLandmarker.createFromOptions(vision,config);}
      if(!aliveRef.current){detector.close();return;}
      if (stream.getVideoTracks().every(track => track.readyState === "ended")) {
        detector.close();
        throw new Error("Camera disconnected.");
      }
      modelRef.current=detector;
      for (const track of stream.getVideoTracks()) {
        track.addEventListener("ended", () => {
          if (streamRef.current === stream) cameraFailed("camera_disconnected", "Camera disconnected.");
        }, { once: true });
      }
      lastVideoTime.current=-1;
      setStatus("live");track("virtual_tryon_camera_started",{product:initialProduct.id});
      rafRef.current=requestAnimationFrame(tick);
    }catch(err){
      const name=err instanceof DOMException?err.name:"";
      const explanation=name==="NotAllowedError"?"Camera permission was denied. Allow camera access in your browser settings and retry.":err instanceof Error?err.message:"Could not start the camera.";
      cameraFailed(name || "setup_failed", explanation);
    }
  };

  useEffect(()=>{
    const visibility=()=>{
      visibleRef.current=!document.hidden;
      // Never carry a lighting evaluation across an inactive camera session.
      lightingHistoryRef.current=[];lastLightingAtRef.current=0;
      if(document.hidden&&lightingCanvasRef.current){
        lightingCanvasRef.current.width=0;lightingCanvasRef.current.height=0;
      }
      if(document.hidden&&lightingStateRef.current!=="unavailable"){
        lightingStateRef.current="unavailable";setLighting("unavailable");
      }
    };
    document.addEventListener("visibilitychange",visibility);
    return()=>document.removeEventListener("visibilitychange",visibility);
  },[]);

  const options=useMemo(()=>products.filter(p=>isArea(p)===active && Boolean(p.colorHex))
    .filter(p=>!brandOnly||hasDocumentedSwatch(p))
    .filter(p=>!filter || [p.brand,p.name].some(v=>v.toLowerCase().includes(filter.toLowerCase()))),[active,filter,products,brandOnly]);
  const availableDigital=useMemo(()=>products.filter(p=>isArea(p)===active&&hasDocumentedSwatch(p)).length,[active,products]);
  const current=selected[active];
  const colorSource=current&&isClearGloss(current)
    ? "Clear gloss: no color pigment overlay; shine is a subtle illustration."
    : current&&hasDocumentedSwatch(current)
    ? "Brand on-screen color reference; actual product pigment and skin results differ."
    : current&&shadeEvidence(current)==="brand-photo"
    ? "Color sampled from a brand's swatch photograph. Photo lighting and blending can change the shade; not a skin match."
    : current&&shadeEvidence(current)==="brand-described"
    ? "Brand describes this hue, but the RGB shown is a Palevie estimate. Actual payoff can differ."
    : current?.subcategory==="eyeshadow"&&/palette|quad|bite.size/i.test(current.name)
    ? "Conceptual palette mood, not the individual eyeshadow pans or real finish."
    : current?.subcategory==="concealer"||current?.subcategory==="cushion"
    ? "Conceptual complexion tint only; NOT a skin-tone or foundation match."
    : "Palevie conceptual color only. This is not a verified brand shade swatch or actual skin payoff.";
  const purchaseOptions=current?shopPurchaseOffers(current):[];
  const hasExactDestination=purchaseOptions.some(o=>o.exactShade||o.retailer==="amazon");
  if (typeof document === "undefined") return null;
  return createPortal(<div ref={dialogRef} className={styles.layer} role="dialog" aria-modal="true" aria-label="Palevie virtual makeup">
    <div className={styles.inner}>
      <header className={styles.header}><div><strong>Virtual Makeup Studio</strong><small>Explore named makeup shades · digital color study</small></div><button ref={closeRef} type="button" onClick={onClose} aria-label="Close makeup studio" className={styles.close}>×</button></header>
      {socialBrowser && status !== "live" && <div className={styles.browserHelp}>
        <span>Camera not opening here? Open this page in Safari or Chrome</span>
        <button type="button" onClick={copyPageLink}>{copyState === "copied" ? "Copied" : "Copy link"}</button>
        {copyState === "manual" && <input aria-label="Page link" value={window.location.href} readOnly onFocus={event => event.target.select()} />}
      </div>}
      {status === "error" && <div className={styles.cameraFallback}>
        <p role="alert">{message}</p>
        <SkinToneSwatches color={(current ?? initialProduct).colorHex!} clear={isClearGloss(current ?? initialProduct)} />
        <button className={styles.start} type="button" onClick={start}>Retry camera</button>
      </div>}
      <div className={styles.camera} hidden={status === "error"}>
        <video ref={videoRef} autoPlay muted playsInline onError={() => { if (status === "live") cameraFailed("video_error", "The camera preview stopped."); }} className={styles.video}/>
        <canvas ref={canvasRef} className={styles.canvas} aria-hidden/>
        {status!=="live"&&<div className={styles.center}>
          <span className={styles.camIcon}>✦</span><b>Your personal makeup mirror</b><p>Preview lips, cheeks, eyes, glow, base, and under-eye concealer in a private live camera view.</p>
          <button disabled={status==="loading"} onClick={start} className={styles.start}>{status==="loading"?"Preparing camera & face tracker…":"Enable camera & try on"}</button>
        </div>}
        {status==="live"&&<div className={styles.cameraTop}>
          <span>{detected?"Face tracked · Preview":"Move into the frame"}</span>
          <button onClick={()=>setBefore(b=>!b)}>{before?"Show makeup":"Before / After"}</button>
        </div>}
        {status==="live"&&detected&&(lighting==="clipped"||lighting==="uneven")&&
          <p className={styles.lightingHint} role="status">
            {lighting==="clipped"
              ?"Strong highlights or deep shadows may shift this color preview. Try soft, even light."
              :"Uneven side lighting may shift this preview. Face a window or a centered light."}
          </p>}
        <p className={styles.disclaimer}>On-device face tracking. No face video uploaded or stored. Artistic shade illustration only; not a real skin-tone match, product finish, or color accuracy test.</p>
      </div>
      <div className={styles.controls}>
        <nav className={styles.tabs} aria-label="Makeup area">{areas.map(area=><button key={area} className={active===area?styles.current:""} onClick={()=>{setActive(area);setFilter("");if(brandOnly){const first=products.find(p=>isArea(p)===area&&hasDocumentedSwatch(p));setSelected(prev=>({...prev,[area]:first}));}}}>{labels[area]}{selected[area]?" ✓":""}</button>)}</nav>
        <div className={styles.selected}>
          <div className={`${styles.currentSwatch} ${current&&isClearGloss(current)?styles.clearSwatch:""}`} style={current&&isClearGloss(current)?undefined:{background:current?.colorHex??"#e5c9d5"}}/>
          <div><strong>{current?current.brand+" · "+current.name:"Choose a "+labels[active].toLowerCase()+" shade"}</strong>
            {current&&<span className={shadeEvidence(current)==="brand-digital"?styles.sourceBrand:shadeEvidence(current)==="brand-photo"?styles.sourcePhoto:shadeEvidence(current)==="brand-described"?styles.sourceDescribed:styles.sourceConcept}>{shadeEvidenceLabel(current)}</span>}
            <small>{current ? colorSource : "Only shades with a digital color reference can be previewed."}</small></div>
        </div>
        <div className={styles.presets} role="group" aria-label="Makeup strength">
          {(["soft","natural","bold"] as const).map(p=><button key={p} type="button" aria-pressed={preset===p} className={preset===p?styles.presetActive:styles.preset} onClick={()=>setPreset(p)}>{p==="soft"?"Soft":p==="natural"?"Natural":"Bold"}</button>)}
        </div>
        <label className={styles.strength}>Application strength <b>{strength}%</b><input aria-label="Makeup intensity" type="range" min="20" max="100" step="5" value={strength} onChange={e=>setStrength(Number(e.target.value))}/></label>
        <div className={styles.sourceFilter}>
          <button type="button" aria-pressed={brandOnly} className={brandOnly?styles.sourceFilterActive:styles.sourceFilterButton} onClick={()=>{const next=!brandOnly;setBrandOnly(next);if(next&&(!current||!hasDocumentedSwatch(current))){const first=products.find(p=>isArea(p)===active&&hasDocumentedSwatch(p));setSelected(prev=>({...prev,[active]:first}));}}}>
            Brand digital refs only ({availableDigital})
          </button>
          <small>{brandOnly?"Showing source-backed screen swatches; not actual skin payoff.":"Flat digital swatches, photo-sampled swatches and concept colors have different evidence levels."}</small>
        </div>
        <input className={styles.search} placeholder={"Search "+labels[active].toLowerCase()+" shades & brands"} value={filter} onChange={e=>setFilter(e.target.value)}/>
        <div className={styles.shades} aria-label={`Available makeup shades (${options.length})`}>{options.slice(0,500).map(p=><button key={p.id} className={current?.id===p.id?styles.activeShade:""} title={p.brand+" "+p.name} aria-label={"Try "+p.brand+" "+p.name} onClick={()=>{setSelected(v=>({...v,[active]:p}));track("virtual_tryon_shade_selected",{product:p.id,area:active});}}><span className={isClearGloss(p)?styles.clearSwatch:""} style={isClearGloss(p)?undefined:{background:p.colorHex??"#c9a6b3"}}/><small>{p.name.split(" · ").slice(-1)[0]}</small></button>)}</div>
        {options.length===0&&<small className={styles.retailNote}>{brandOnly?"No brand digital swatches recorded in this category. Switch off this filter for illustrated previews.":"No shades match this search."}</small>}
        {current&&purchaseOptions.length>0&&<div className={styles.purchaseOptions} aria-label="Where to buy this makeup shade">{purchaseOptions.map(o=>{
          const retailerLabel=o.retailer==="official"?"Official store":o.retailer==="target"?"Target":"Amazon";
          const action=o.retailer==="amazon"?"View product":o.exactShade?"View shade":"Choose shade";
          const medium=o.retailer==="amazon"?"affiliate":"referral";
          const href=`/go/${o.id}?v=${encodeURIComponent(getVisitorId())}&utm_source=virtual_makeup&utm_medium=${medium}`;
          return <a key={o.id} className={styles.buy} href={href} target="_blank" rel={o.retailer==="amazon"?"nofollow sponsored noopener noreferrer":"noopener noreferrer"}
            onClick={()=>{track("virtual_tryon_shop_click",{product:current.id,retailer:o.retailer,exactShade:o.exactShade===true});track("retailer_outbound_click",{retailer:o.retailer,product:current.id,surface:"virtual_makeup"});if(o.retailer==="amazon")track("affiliate_outbound_click",{retailer:"amazon",product:current.id,surface:"virtual_makeup"});}}>
            <span>{retailerLabel}</span><b>{action} ↗</b>
          </a>;
        })}</div>}
        {current&&<small className={styles.retailNote}>
          {shadeEvidence(current)==="brand-digital"?"Brand digital screen reference, not measured cosmetic payoff."
          :shadeEvidence(current)==="brand-photo"?"Brand swatch photo RGB, still influenced by studio lighting and not exact on skin."
          :shadeEvidence(current)==="brand-described"?"Brand-described hue, with Palevie-estimated RGB; not an exact shade match."
          :"Palevie illustrative tint, not an exact shade match."}
          {" "}{hasExactDestination?"Check the actual shade, stock and finish on the retailer's page.":"Select the named shade on the retailer's product-family page."}
        </small>}
      </div>
    </div>
  </div>, document.body);
}
