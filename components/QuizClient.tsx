"use client";
import { useEffect,useMemo,useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import { QUIZ_QUESTIONS, scoreQuiz, QuizResult, ACTS, confirmDrape, type ActId } from "@/lib/quiz";
import { getToneProfile } from "@/lib/palettes";
import { getToneDetail } from "@/lib/toneDetail";
import { catalogProducts } from "@/data/products";
import { scoreColor, hexToRgb } from "@/lib/color";
import { heroArt, activeTod } from "@/lib/heroArt";
import type { TimeOfDay } from "@/lib/theme";
import { saveProfile } from "@/lib/profile";
import { getVisitorId, track } from "@/lib/analytics";
import { syncColorProfileToCloud, saveQuizResultToCloud } from "@/lib/cloudProfile";
import ShareResult from "@/components/ShareResult";
import IosInstallPrompt from "@/components/IosInstallPrompt";
import CameraDrape from "@/components/CameraDrape";
import { CAT_ICON, MARK } from "@/components/icons";
const STATE_KEY="palevie-quiz-state-v1";
const DETAIL_STEPS=[9,10,20] as const;
type SavedState={answers:(number|null)[];step:number;cantTell?:number[];fromQuick?:boolean};
function loadState():SavedState{if(typeof window!=="undefined"){try{const raw=localStorage.getItem(STATE_KEY);if(raw){const p=JSON.parse(raw);if(Array.isArray(p.answers)&&p.answers.length===QUIZ_QUESTIONS.length)return p}}catch{}}return{answers:QUIZ_QUESTIONS.map(()=>null),step:0,cantTell:[]}}
export default function QuizClient(){
 const [answers,setAnswers]=useState<(number|null)[]>(QUIZ_QUESTIONS.map(()=>null));const [step,setStep]=useState(0);const [hydrated,setHydrated]=useState(false);const [result,setResult]=useState<QuizResult|null>(null);const [pending,setPending]=useState<QuizResult|null>(null);const [side,setSide]=useState(0);const [full,setFull]=useState(false);const [cantTell,setCantTell]=useState<number[]>([]);const [queue,setQueue]=useState<number[]|null>(null);const [gated,setGated]=useState(false);const [actSeen,setActSeen]=useState<ActId[]>([1]);const [autoAdvancing,setAutoAdvancing]=useState(false);const [drapeMode,setDrapeMode]=useState<"camera"|"mirror"|null>(null);const [resumeFromQuick,setResumeFromQuick]=useState(false);
 useEffect(()=>{setSide(0);setFull(false);setAutoAdvancing(false)},[step]);
 // The result screen is its own page — the quiz hero and tabs step aside.
 useEffect(()=>{const on=Boolean(result||pending);document.body.classList.toggle("quiz-focus",on);
  return()=>{document.body.classList.remove("quiz-focus")}},[result,pending]);
 // Every question starts at the same scroll position, so the buttons never
 // move under the thumb between taps.
 useEffect(()=>{const el=document.getElementById("qz-card");if(!el)return;
  const y=el.getBoundingClientRect().top+window.scrollY-8;
  window.scrollTo({top:Math.max(0,y),behavior:"auto"})},[step]);
 useEffect(()=>{const s=loadState();setAnswers(s.answers);if(!s.fromQuick){window.location.replace("/quiz");return;}setStep(DETAIL_STEPS.includes(s.step as 9|10|20)?s.step:9);setCantTell(s.cantTell??[]);setResumeFromQuick(true);setHydrated(true);track(s.fromQuick?"quiz_detailed_started":"quiz_started")},[]);useEffect(()=>{if(hydrated)localStorage.setItem(STATE_KEY,JSON.stringify({answers,step,cantTell,fromQuick:resumeFromQuick}))},[answers,step,cantTell,hydrated,resumeFromQuick]);
 const q=QUIZ_QUESTIONS[step];
 const prevAct=step>0?QUIZ_QUESTIONS[step-1].act:null;
 const actOpens=!resumeFromQuick&&!queue&&prevAct!==null&&prevAct!==q.act;
 const showDrapeGuide=!resumeFromQuick&&!queue&&!actSeen.includes(2)&&actOpens&&q.id==="jewelry";
 const selected=answers[step];const progress=resumeFromQuick?Math.round((DETAIL_STEPS.indexOf(step as 9|10|20)/DETAIL_STEPS.length)*100):Math.round(((step+(selected!==null?1:0))/QUIZ_QUESTIONS.length)*100);const quickAdvance=q.kind!=="drape";
 function choose(idx:number){const next=[...answers];next[step]=idx;setAnswers(next);track("quiz_answered",{question:q.id,step:step+1})}
 function advance(na:(number|null)[],ct:number[]){
  if(queue){const rest=queue.filter(i=>i!==step);setQueue(rest.length?rest:null);
   if(rest.length){setStep(rest[0]);return}
   finish(na,ct);return}
  if(resumeFromQuick){const next=DETAIL_STEPS.find(i=>i>step);if(next!==undefined)setStep(next);else finish(na,ct);return;}
  if(step<QUIZ_QUESTIONS.length-1)setStep(v=>v+1); else finish(na,ct);
 }
 function chooseAndNext(idx:number){const na=[...answers];na[step]=idx;setAnswers(na);const ct=cantTell.filter(i=>i!==step);setCantTell(ct);track("quiz_answered",{question:q.id,step:step+1});advance(na,ct)}
 function chooseAndAutoNext(idx:number){
  if(autoAdvancing)return;
  const na=[...answers];na[step]=idx;setAnswers(na);
  const ct=cantTell.filter(i=>i!==step);setCantTell(ct);
  track("quiz_answered",{question:q.id,step:step+1});
  setAutoAdvancing(true);
  window.setTimeout(()=>advance(na,ct),260);
 }
 function next(){if(selected===null)return;advance(answers,cantTell)}
 /** Skip stores nothing: the engine scores what was answered and reports the gap. */
 function skip(){const na=[...answers];na[step]=null;setAnswers(na);advance(na,cantTell)}
 /** "Can't tell" is also null, but recorded as a neutral-undertone signal. */
 function cannotTell(){const na=[...answers];na[step]=null;setAnswers(na);const ct=cantTell.includes(step)?cantTell:[...cantTell,step];setCantTell(ct);advance(na,ct)}
 /** Re-ask only the skipped questions, then re-score. */
 function fillGaps(list:number[]){if(!list.length)return;setResult(null);setGated(false);setQueue([...list]);setStep(list[0])}
 function finish(finalAnswers:(number|null)[],ct:number[]=cantTell){const r=scoreQuiz(finalAnswers,{cantTell:ct,minAnswers:resumeFromQuick?7:undefined});
  if(!r.sufficient){setGated(true);setResult(r);localStorage.removeItem(STATE_KEY);return}
  setGated(false);setPending(r);const profile={primaryType:r.ranked[0].id,secondaryType:r.ranked[1].id,ranked:r.ranked,scores:r.axes,confidence:r.confidence,source:"quiz" as const,createdAt:new Date().toISOString()};saveProfile(profile);void syncColorProfileToCloud(profile);void saveQuizResultToCloud(r);track("quiz_completed",{profile:r.ranked[0].id,confidence:r.confidence});localStorage.removeItem(STATE_KEY)}
 function restart(){if(resumeFromQuick){try{localStorage.removeItem("palevie-quick-quiz-v2");localStorage.removeItem(STATE_KEY)}catch{}window.location.assign("/quiz");return;}setAnswers(QUIZ_QUESTIONS.map(()=>null));setCantTell([]);setQueue(null);setGated(false);setResumeFromQuick(false);setStep(0);setResult(null);localStorage.removeItem(STATE_KEY);track("quiz_started",{restart:true})}
 if(gated&&result&&resumeFromQuick)return <div className="qz"><div className="h2-card qz-gate"><span className="rs-eyebrow">Need a few more observations</span><h2>Not enough information yet</h2><p>We need at least seven observations before suggesting a color direction. You never need to guess which colors suit you.</p><Link className="rs-cta" href="/quiz">Return to Quick Quiz</Link></div></div>;
 if(gated&&result)return <div className="qz"><div className="h2-card qz-gate">
   <span className="rs-eyebrow">{MARK.flower} Not enough to call it</span>
   <h2>You skipped {result.skipped.length} of {result.totalCount}</h2>
   <p>A reading needs at least {Math.ceil(result.totalCount/2)} answers. Guessing the rest would just make up a season for you.</p>
   <button className="rs-cta" onClick={()=>fillGaps(result.skipped)}>Answer the {result.skipped.length} I skipped {MARK.chevron}</button>
   <button className="rs-cta2" onClick={restart}>Start over</button>
  </div></div>;
 if(result)return <QuizResultView result={result} fromQuick={resumeFromQuick} onRestart={restart} onFillGaps={()=>fillGaps(result.skipped)}/>;
 if(pending)return <AnalyzingView onDone={()=>{setResult(pending);setPending(null)}}/>;
 return <div className="qz">
  {showDrapeGuide&&(
   <DrapeGuide onSelect={(mode)=>{
    track("drape_guide_continued",{step:step+1,mode});
    track("drape_mode_selected",{mode,step:step+1});
    setDrapeMode(mode);
    setActSeen(a=>[...a,q.act]);
   }}/>
  )}
  {actOpens&&!actSeen.includes(q.act)&&q.id!=="jewelry"&&!showDrapeGuide&&(
   <div className="qz-inter">
    <div className="qz-inter-card">
     <span className="rs-eyebrow">{MARK.flower} Step {q.act} of 3</span>
     <h2>{ACTS[q.act].label}</h2>
     <p>{ACTS[q.act].intro}</p>
     <button className="rs-cta" onClick={()=>setActSeen(a=>[...a,q.act])}>Continue {MARK.chevron}</button>
    </div>
   </div>)}
  <div className="h2-card qz-card" id="qz-card">
   <div className="qz-prog">
    <div className="qz-bar" role="progressbar" aria-label="Quiz progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}><i style={{width:`${progress}%`}}/></div>
   </div>

   <span className="qz-act">{resumeFromQuick?`More about you · ${DETAIL_STEPS.indexOf(step as 9|10|20)+1} of ${DETAIL_STEPS.length}`:`Step ${q.act} of 3 · ${ACTS[q.act].label}`}</span>
   {resumeFromQuick?<p className="qz-start-note">Your 7 quick answers are saved. Just 3 more questions — none asks what suits you.</p>:step===0?<p className="qz-start-note">21 detailed questions · No filters, no signup · Tap an answer to start.</p>:null}
   <h2 className="qz-q">{q.text}</h2>
   {q.help&&<p className="qz-help">{q.id==="confirm"
     ? `Your answers put ${confirmDrape(answers).options[0].label} and ${confirmDrape(answers).options[1].label} neck and neck. This drape settles it.`
     : drapeMode==="camera"&&q.kind==="drape"
       ? "Tap Live Guide above the camera for light and brightness-contrast help. Read the held comparison, or tap Refresh comparison. It does not choose an answer for you."
       : q.help}</p>}

   {q.kind==="drape" ? (()=>{const opts=q.id==="confirm"?confirmDrape(answers).options:q.options;const sw=opts.filter(o=>o.hex);const cur=sw[side]??sw[0];const curIdx=opts.indexOf(cur);
    const toggle=<div className="dr-toggle">{sw.map((o,i)=><button key={o.label} className={side===i?"on":""} onPointerDown={()=>setSide(i)}>{o.label}</button>)}</div>;
    const pick=<button className="dr-pick" onPointerDown={()=>{setFull(false);chooseAndNext(curIdx)}}>{MARK.check} This looks better</button>;
    const cant=<button className="qz-skip dr-skip" onPointerDown={()=>{setFull(false);cannotTell()}}>Honestly can&apos;t tell</button>;
    if(drapeMode==="camera")return <CameraDrape
      colors={sw.map(o=>({label:o.label,hex:o.hex as string}))}
      side={side}
      onSide={setSide}
      onPick={()=>chooseAndNext(curIdx)}
      onCant={cannotTell}
      onPrev={step>0?()=>setStep(st=>st-1):undefined}
      onUseMirror={()=>setDrapeMode("mirror")}
    />;
    return <div className="dr">
     <div className="dr-swatch" style={{background:cur.hex}}>
      <button className="dr-expand" onClick={()=>setFull(true)} aria-label="Fill the screen">{MARK.expand} Fill screen</button>
      <span>{cur.label}</span>
     </div>
     {toggle}
     <div className="qz-actions">{pick}{cant}
      {step>0 && <button className="dr-prev" onClick={()=>setStep(st=>st-1)}>{MARK.back} Previous question</button>}
     </div>
     {full && <div className="dr-full" style={{background:cur.hex}}>
       <button className="dr-close" onClick={()=>setFull(false)} aria-label="Close">{MARK.close}</button>
       <div className="dr-full-ui">{toggle}{pick}{cant}</div>
     </div>}
    </div>})() :
   <>
    <div className={q.options.some(o=>o.tone||o.img)?"qz-tones":"qz-opts"}>{q.options.map((o,idx)=>
     o.tone||o.img
      ? <button key={o.label} className={`qz-tone ${selected===idx?"on":""}`} disabled={autoAdvancing} onClick={()=>quickAdvance?chooseAndAutoNext(idx):choose(idx)}>
         <span className="qz-tone-tile" style={{background:o.tone}} aria-hidden/>
         <span className="qz-tone-tx">{o.label}<i/></span>
        </button>
      : <button key={o.label} className={`qz-opt ${selected===idx?"on":""}`} disabled={autoAdvancing} onClick={()=>quickAdvance?chooseAndAutoNext(idx):choose(idx)}>
         <span>{o.label}</span><i/>
        </button>)}
    </div>
    <div className="qz-actions">
    <button className="qz-skip" disabled={autoAdvancing} onClick={skip}>Not sure — skip</button>
    {step>0 && <button className="dr-prev" onClick={()=>setStep(st=>st-1)}>{MARK.back} Previous question</button>}
    </div>
   </>}
  </div>
 </div>;
}

function DrapeGuide({onSelect}:{onSelect:(mode:"camera"|"mirror")=>void}){
 useEffect(()=>{track("drape_guide_shown",{surface:"quiz",step:5})},[]);
 return <div className="qz-inter dg-overlay">
  <section className="dg-card" role="dialog" aria-modal="true" aria-labelledby="dg-title">
   <div className="dg-head">
    <span className="qz-act">Step 2 of 3 · Draping</span>
    <h2 id="dg-title">Choose how you want to drape</h2>
    <p>Compare colors next to your face. With the front camera, tap Live Guide above the preview for on-device light and brightness-contrast help.</p>
   </div>

   <div className="dg-methods">
    <button type="button" className="dg-method dg-method-primary" onClick={()=>onSelect("camera")}>
     <span className="dg-method-icon" aria-hidden>◎</span>
     <span><b>Use front camera</b><small>Optional Live Guide · no mirror needed</small></span>
     <i>{MARK.chevron}</i>
    </button>
    <button type="button" className="dg-method" onClick={()=>onSelect("mirror")}>
     <span className="dg-method-icon" aria-hidden>◯</span>
     <span><b>Use a mirror instead</b><small>Hold the color screen beside your cheek</small></span>
     <i>{MARK.chevron}</i>
    </button>
   </div>

   <div className="dg-camera-tips">
    <span>☀ <b>Bright neutral light</b></span>
    <span>◌ <b>Face centered</b></span>
    <span>⊘ <b>No beauty filters</b></span>
   </div>

   <p className="dg-privacy" data-guide-instructions><b>How to use Live Guide:</b> Turn on the camera → tap <b>Live Guide</b> above it → wait for <b>Comparison held</b>. The two color cards stay still so you can read them. Tap <b>Refresh comparison</b> to check again. This is contrast help, not an automatic tone result; <b>Honestly can&apos;t tell</b> is always available.</p>

   <p className="dg-privacy">Your camera preview stays on your device. The optional Live Guide processes frames only in memory. Palevie does not save or upload images or guide measurements.</p>
  </section>
 </div>;
}

function QuizResultView({result,onRestart,onFillGaps,fromQuick=false}:{result:QuizResult;onRestart:()=>void;onFillGaps:()=>void;fromQuick?:boolean}){
 const id=result.ranked[0].id;
 const primary=useMemo(()=>getToneProfile(id),[id]);
 const detail=useMemo(()=>getToneDetail(id),[id]);
 const amazonMatches=useMemo(()=>{
  const ranked=catalogProducts
   .filter(p=>p.category==="makeup"&&Boolean(p.colorHex)&&Boolean(p.offers[0]))
   .map(p=>({...p,fit:scoreColor(hexToRgb(p.colorHex as string),primary).colorFit}))
   .sort((a,b)=>b.fit-a.fit);
  const picks:typeof ranked=[];
  const seen=new Set<string>();
  for(const p of ranked){
   if(seen.has(p.subcategory))continue;
   picks.push(p);seen.add(p.subcategory);
   if(picks.length===3)break;
  }
  if(picks.length<3){
   for(const p of ranked){
    if(picks.some(x=>x.id===p.id))continue;
    picks.push(p);
    if(picks.length===3)break;
   }
  }
  return picks;
 },[primary]);
 const season=(primary.season||"Summer").toLowerCase() as "spring"|"summer"|"autumn"|"winter";
 const [tod,setTod]=useState<TimeOfDay>("day");
 useEffect(()=>{setTod(activeTod())},[]);
 return <div className="rs" data-season={season}>
  <IosInstallPrompt />
  <section className="rs-hero">
   <div className="rs-hero-art" aria-hidden style={{backgroundImage:`url('${heroArt(season,tod)}')`}}/>
   <div className="rs-hero-tx">
    <span className="rs-eyebrow">{MARK.flower} Quiz Result</span>
    <p className="rs-lead">{fromQuick?"An exploratory 16-tone direction":"You\u0027re a"}</p>
    <h1>{primary.name}</h1>
   </div>
  </section>

  {fromQuick&&<div className="h2-card rs-gaps"><b>A starting point, not a confirmed color season</b><p>Your natural features help us suggest colors to explore, but they cannot determine your undertone or an exact 16-tone season. Try shades in different lighting and keep what you enjoy.</p></div>}
  {!fromQuick&&(result.unresolvedAxes.length>0||result.skipped.length>0)&&(
   <div className="h2-card rs-gaps">
    <b>{result.unresolvedAxes.length>0?result.headline:`Based on ${result.answeredCount} of ${result.totalCount} answers`}</b>
    <p>{result.unresolvedAxes.length>0
      ? "You skipped enough that one axis couldn't be called. This is the closest read on what you did answer."
      : "Filling the gaps sharpens the match."}</p>
    {result.skipped.length>0&&<button className="rs-cta2 rs-gaps-cta" onClick={onFillGaps}>Answer the {result.skipped.length} I skipped {MARK.chevron}</button>}
   </div>)}

  <div className="rs-traits">{detail.traits.map(t=><span key={t}>{t}</span>)}</div>

  <p className="rs-blurb">{detail.blurb}</p>

  <div className="h2-card rs-palette">
   <div className="h2-cardhead"><b>Your {primary.name} palette</b></div>
   <div className="rs-chips">{primary.colors.slice(0,8).map(c=><i key={c} style={{background:c}}/>)}</div>
  </div>

  <section className="h2-card rs-shop-paths" aria-labelledby="rs-shop-path-title">
   <div className="rs-shop-intro">
    <span className="rs-eyebrow">{MARK.flower} Your colors, your style</span>
    <h2 id="rs-shop-path-title">Find your look in fashion &amp; beauty</h2>
    <p>Start with colors to wear near your face, then compare makeup shades that work with your {primary.name} direction.</p>
   </div>
   <div className="rs-shop-path-grid">
    <Link href="/shop?tab=clothes" className="rs-shop-path rs-shop-path-fashion"
     onClick={()=>track("shop_category_selected",{category:"fashion",surface:"quiz_result",tone:id,season})}>
     <span className="rs-shop-path-kicker">01 / FASHION</span>
     <strong>Shop Fashion</strong>
     <span className="rs-shop-path-desc">Casual outfit ideas built around your palette colors.</span>
     <span className="rs-shop-path-swatches" aria-hidden>
      {primary.colors.slice(0,5).map((hex,i)=><i key={i} style={{background:hex}}/>)}
     </span>
     <span className="rs-shop-path-action">Explore outfit ideas <span aria-hidden>↗</span></span>
    </Link>
    <Link href="/shop?tab=beauty" className="rs-shop-path rs-shop-path-beauty"
     onClick={()=>track("shop_category_selected",{category:"beauty",surface:"quiz_result",tone:id,season})}>
     <span className="rs-shop-path-kicker">02 / BEAUTY</span>
     <strong>Shop Beauty</strong>
     <span className="rs-shop-path-desc">Lip, cheek and eye shades to compare with your palette.</span>
     <span className="rs-shop-path-swatches" aria-hidden>
      {amazonMatches.slice(0,5).map(p=><i key={p.id} style={{background:p.colorHex}}/>)}
     </span>
     <span className="rs-shop-path-action">Browse verified makeup <span aria-hidden>↗</span></span>
    </Link>
   </div>
  </section>

  {amazonMatches.length>0&&<section className="h2-card rs-amazon">
   <div className="rs-amazon-head">
    <div>
     <span className="rs-eyebrow">{MARK.flower} Shop your result</span>
     <h2>Makeup shades to explore</h2>
     <p>Palette-inspired product ideas to compare, not guaranteed shade matches.</p>
    </div>
   </div>
   <div className="rs-amazon-grid">
    {amazonMatches.map((p,i)=>{
     const offer=p.offers[0];
     const href=`/go/${offer.id}?v=${encodeURIComponent(getVisitorId())}&tone=${encodeURIComponent(id)}&utm_source=quiz_result&utm_medium=affiliate`;
     return <article key={p.id} className="rs-amazon-item">
      <div className="rs-amazon-rank">#{i+1}</div>
      <div className="rs-amazon-swatch" style={{background:p.colorHex}} aria-hidden/>
      <div className="rs-amazon-copy">
       <small>{p.brand} · {p.subcategory}</small>
       <b>{p.name}</b>
       <p>Palette-inspired suggestion</p>
      </div>
      <a href={href} target="_blank" rel="nofollow sponsored noopener noreferrer"
       onClick={()=>track("affiliate_outbound_click",{retailer:"amazon",product:p.id,category:"beauty",surface:"quiz_result",rank:i+1,tone:id})}>
       View on Amazon {MARK.chevron}
      </a>
     </article>;
    })}
   </div>
   <p className="rs-amazon-note">As an Amazon Associate, Palevie may earn from qualifying purchases.</p>
  </section>}

  <div className="rs-duo">
   <div className="h2-card rs-names">
    <div className="h2-cardhead"><b>Colors to try</b></div>
    <div className="rs-names-row">{detail.best.map(c=>
      <span key={c.hex+c.name}><i style={{background:c.hex}}/><small>{c.name}</small></span>)}
    </div>
   </div>
   <div className="h2-card rs-names">
    <div className="h2-cardhead"><b>Compare with</b></div>
    <div className="rs-names-row">{detail.avoid.map(c=>
      <span key={c.hex+c.name}><i style={{background:c.hex}}/><small>{c.name}</small></span>)}
    </div>
   </div>
  </div>

  <div className="h2-card rs-makeup">
   <img src="/img/flatlay.webp" alt="" loading="lazy"/>
   <div>
    <b>Makeup direction</b>
    <p>{detail.makeup}</p>
   </div>
  </div>

  <ShareResult toneId={id} toneName={primary.name}/>

  <div className="h2-card rs-more">
   <div className="h2-cardhead"><b>Go deeper</b></div>
   <Link href="/shop?tab=beauty" className="rs-more-row" onClick={()=>track("shop_category_selected",{category:"beauty",surface:"quiz_result_more",tone:id})}><span className="rs-more-ic">{CAT_ICON.lip}</span><em>Shop Beauty</em>{MARK.chevron}</Link>
   <Link href="/shop?tab=lip" className="rs-more-row" onClick={()=>track("shop_category_selected",{category:"beauty",surface:"quiz_result_more",tone:id})}><span className="rs-more-ic">{CAT_ICON.cheek}</span><em>Lipstick in my shades</em>{MARK.chevron}</Link>
   <Link href="/shop?tab=clothes" className="rs-more-row" onClick={()=>track("shop_category_selected",{category:"fashion",surface:"quiz_result_more",tone:id})}><span className="rs-more-ic">{CAT_ICON.clothes}</span><em>Dress in my colors</em>{MARK.chevron}</Link>
   <Link href="/quiz?tab=skin" className="rs-more-row"><span className="rs-more-ic">{CAT_ICON.skin}</span><em>Skin profile</em>{MARK.chevron}</Link>
  </div>

  <div className="h2-card rs-rank">
   <div className="h2-cardhead"><b>Nearby palette directions</b></div>
   {result.ranked.slice(0,3).map((r,i)=><div key={r.id} className="rs-rank-row"><span><u>{i+1}</u>{r.name}</span><b>Explore</b></div>)}
  </div>

  <div className="rs-foot">
   <button className="rs-retake" onClick={onRestart}>{MARK.retake} Retake the quiz</button>
   <p className="rs-note">These are exploratory styling suggestions, not a validated undertone or seasonal diagnosis. Choose shades that you enjoy.</p>
  </div>
 </div>}

function AnalyzingView({onDone}:{onDone:()=>void}){
 const STEPS=["Reading undertone","Comparing contrast","Matching your season"];
 const [pct,setPct]=useState(0);
 useEffect(()=>{
  const t0=Date.now();const DUR=4200;
  const iv=setInterval(()=>{
   const p=Math.min(100,Math.round((Date.now()-t0)/DUR*100));
   setPct(p);
   if(p>=100){clearInterval(iv);setTimeout(onDone,420)}
  },40);
  return()=>clearInterval(iv);
 },[onDone]);
 const done=Math.floor(pct/(100/STEPS.length));
 return <div className="an">
  <div className="an-inner">
   <span className="an-brand">Palevie</span>
   <h2>Finding your color season</h2>
   <p className="an-sub">We&apos;re reading your answers and matching your best palette.</p>

   <div className="h2-card an-card">
    <img className="an-art" src="/img/analyzing_art_v2.webp" alt=""/>
    <div className="an-prog">
     <div className="an-bar"><i style={{width:`${pct}%`}}/></div>
     <b>{pct}%</b>
    </div>
    <ul className="an-list">
     {STEPS.map((st,i)=>{
      const state=pct>=100?"done":i<done?"done":i===done?"now":"todo";
      return <li key={st} className={state}>
       <b>{state==="done"?MARK.check:null}</b><span>{st}</span>
       {state==="now"&&<i>Analyzing…</i>}
      </li>;
     })}
    </ul>
   </div>

   <div className="h2-card an-palette">
    <div className="an-palette-tx"><b>Mixing your palette…</b><small>No peeking — it lands on the next screen.</small></div>
    <div className="an-chips an-paint">{["#EADCF3","#F2CBDD","#F3B8C4","#FADCE4","#D8E3F2","#EFE3D8"].map((c,i)=>
      <i key={c} style={{background:c,animationDelay:`${i*0.22}s`}}/>)}</div>
   </div>

   <p className="an-note">This usually takes a few seconds. Thanks for your patience.</p>
  </div>
 </div>;
}
