/** Recheck the live media objects at click time, not a possibly stale React flag. */
export function canRateCamera(video:HTMLVideoElement|null,stream:MediaStream|null,visible:boolean):boolean{
  if(!visible||!video||!stream||video.srcObject!==stream||video.paused||video.ended||video.readyState<2||video.videoWidth<=0||video.videoHeight<=0)return false;
  return stream.getVideoTracks().some(track=>track.readyState==="live"&&!track.muted&&track.enabled);
}
/** Ignore late failures from a replaced camera session. */
export async function playCurrentCamera(video:HTMLVideoElement,isCurrent:()=>boolean,onError:(error:unknown)=>void):Promise<void>{
  try{await video.play();}catch(error){if(isCurrent())onError(error);}
}
/** Some browser/wrapper errors come from another realm, so instanceof DOMException
 * can reject a genuine permission error. Read only a whitelisted name, never a raw
 * message or arbitrary error data, for the UI and coarse telemetry. */
export function cameraErrorReason(error:unknown):string{
  try{
    const name=error&&typeof error==="object"?(error as {name?:unknown}).name:undefined;
    if(name==="PermissionDeniedError")return "NotAllowedError";
    if(name==="DevicesNotFoundError")return "NotFoundError";
    if(name==="TrackStartError")return "NotReadableError";
    if(name==="ConstraintNotSatisfiedError")return "OverconstrainedError";
    if(typeof name==="string"&&["NotAllowedError","NotFoundError","NotReadableError","OverconstrainedError","AbortError","SecurityError","InvalidStateError","TypeError"].includes(name))return name;
  }catch{/* An unusual throwing property cannot interrupt the mirror fallback. */}
  return "camera_error";
}
