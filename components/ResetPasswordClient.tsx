"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {getSupabaseBrowser} from "@/lib/supabaseBrowser";
import {newPasswordError,authErrorMessage} from "@/lib/passwordPolicy";
import PasswordSafetyNotice from "./PasswordSafetyNotice";
export default function ResetPasswordClient(){
  const [ready,setReady]=useState(false),[ok,setOk]=useState(false),[pw,setPw]=useState(""),[pw2,setPw2]=useState(""),[status,setStatus]=useState(""),[busy,setBusy]=useState(false),[saved,setSaved]=useState(false),[fieldError,setFieldError]=useState(""),[serviceError,setServiceError]=useState("");
  const mounted=useRef(false),pending=useRef(false);
  useEffect(()=>{
    mounted.current=true;let disposed=false,sessionEvent=false;
    const supabase=getSupabaseBrowser();if(!supabase){setStatus("Account service is unavailable. Your password was not changed.");setReady(true);return()=>{mounted.current=false;};}
    const timer=setTimeout(()=>{if(!disposed&&!sessionEvent){setReady(true);setStatus("The reset session could not be loaded. Reopen your email link or try signing in.");}},10000);
    const {data:sub}=supabase.auth.onAuthStateChange((_event,session)=>{if(!disposed){sessionEvent=true;clearTimeout(timer);setOk(!!session);setReady(true);}});
    void supabase.auth.getSession().then(({data,error})=>{if(disposed||sessionEvent)return;clearTimeout(timer);setOk(!error&&!!data.session);setReady(true);if(error)setStatus("Your reset session could not be loaded. Reopen the email link.");}).catch(()=>{if(!disposed&&!sessionEvent){clearTimeout(timer);setReady(true);setStatus("Could not reach the sign-in service. Please try again.");}});
    return()=>{disposed=true;mounted.current=false;clearTimeout(timer);sub.subscription.unsubscribe();};
  },[]);
  async function save(){
    if(pending.current||saved||!ok)return;
    setServiceError("");
    const problem=pw!==pw2?"Passwords don't match.":newPasswordError(pw);
    if(problem){setStatus("");return setFieldError(problem);}
    setFieldError("");
    const supabase=getSupabaseBrowser();if(!supabase)return setStatus("Account service is unavailable.");
    const password=pw;pending.current=true;setBusy(true);setStatus("Checking password safety and saving…");
    const slow=setTimeout(()=>{if(mounted.current)setStatus("The sign-in service is taking longer than usual. Do not submit again; check the result here or sign in using your email link.");},12000);
    try{
      // Shared client guard checks a new password before the Auth request.
      const {error}=await supabase.auth.updateUser({password});
      if(!mounted.current)return;
      if(error){
        setStatus("");const message=authErrorMessage(error,"We could not confirm the password change. Please try again, or request a new reset link."),code=(error as {code?:unknown}).code;
        // Only password-quality problems belong on the inputs; service/session errors are form-level.
        if(code==="weak_password"||code==="same_password")setFieldError(message);else setServiceError(message);
        return;
      }
      setPw("");setPw2("");setFieldError("");setServiceError("");setSaved(true);setStatus("Your new password is saved. Return to your account when ready.");
    }catch{if(mounted.current){setFieldError("");setStatus("Could not confirm the password change. Try signing in or request a new reset link before retrying.");}}
    finally{clearTimeout(slow);pending.current=false;if(mounted.current)setBusy(false);}
  }
  if(!ready)return <div className="beauty-card" role="status">Loading your reset session…</div>;
  if(!ok)return <div className="beauty-card" style={{textAlign:"center"}}><p className="lede-small">{status||"This reset link has expired or was already used. Request a new one from the sign-in screen."}</p><Link className="button rose" href="/account">Back to sign in</Link></div>;
  if(saved)return <div className="beauty-card"><p role="status">{status}</p><Link className="button rose" href="/account">Return to account</Link></div>;
  return <form className="beauty-card account-card" onSubmit={e=>{e.preventDefault();void save();}} aria-busy={busy}>
    <label className="skin-field"><span>New password</span><input type="password" autoComplete="new-password" value={pw} disabled={busy} onChange={e=>{setPw(e.target.value);setFieldError("");}} placeholder="At least 12 characters" aria-invalid={fieldError?true:undefined} aria-describedby={fieldError?"reset-pw-error":undefined} required/></label>
    <label className="skin-field"><span>Confirm password</span><input type="password" autoComplete="new-password" value={pw2} disabled={busy} onChange={e=>{setPw2(e.target.value);setFieldError("");}} placeholder="Same again" aria-invalid={fieldError?true:undefined} aria-describedby={fieldError?"reset-pw-error":undefined} required/></label>
    <button type="submit" className="button rose" disabled={busy}>{busy?"Checking and saving…":"Save new password ✦"}</button><PasswordSafetyNotice/>
    {fieldError&&<p id="reset-pw-error" className="error-text" role="alert">{fieldError}</p>}
    {serviceError&&<p id="reset-service-error" className="error-text" role="alert">{serviceError}</p>}
    {status&&<p className="soft-note" role="status">{status}</p>}
  </form>;
}
