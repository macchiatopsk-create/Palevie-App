"use client";
import { SUPPORT_EMAIL } from "@/lib/siteConfig";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {getSupabaseBrowser} from "@/lib/supabaseBrowser";
import {NEW_PASSWORD_HELP,newPasswordError,authErrorMessage} from "@/lib/passwordPolicy";
import {track} from "@/lib/analytics";
import {claimLocalData,releaseLocalData,clearPersonalData,PERSONAL_STORAGE_KEYS} from "@/lib/localOwner";
import {loadProfile,saveProfile,type ColorProfile} from "@/lib/profile";
import {loadSkinProfile,type SkinProfile} from "@/lib/skincare";
import {safeStorage,readStoredJson} from "@/lib/safeStorage";
import {syncWishlist} from "@/lib/cloudWishlist";
import {loadWishlist,WISHLIST_EVENT} from "@/lib/wishlist";
import {updateMember,cleanName,MEMBER_STEPS} from "@/lib/member";
import {loadDiscoveryPreferences,DISCOVERY_EVENT} from "@/lib/discoveryPreferences";
import {COLOR_MOODS} from "@/lib/colorDiscovery";
import {NAV_ICON} from "./icons";
type Account={id:string;email:string;displayName:string;createdAt:string};
const timestamp=(value:unknown)=>{const t=value&&typeof value==="object"?Date.parse(String((value as {createdAt?:unknown}).createdAt||"")):0;return Number.isFinite(t)?t:0;};
const CREDENTIAL_CODES=["invalid_credentials","email_not_confirmed","invalid_grant","user_not_found"];
/** Separate wrong-credential failures from throttling and network/service failures. */
function signInErrorKind(error:unknown):"credentials"|"rate_limit"|"service"{
  try{
    const e=(error&&typeof error==="object"?error:{}) as {code?:unknown;status?:unknown;name?:unknown};
    if(e.code==="over_request_rate_limit"||e.code==="over_email_send_rate_limit"||e.status===429)return "rate_limit";
    if(typeof e.code==="string"&&CREDENTIAL_CODES.includes(e.code))return "credentials";
    if(typeof e.code==="string"&&e.code)return "service";
    if(typeof e.status==="number"&&e.status>=500)return "service";
    if(e.name==="AuthRetryableFetchError"||e.name==="AuthUnknownError")return "service";
  }catch{/* An odd error object is treated as a credential failure below. */}
  return "credentials";
}
export default function AccountClient(){
  const router=useRouter(),mounted=useRef(true),busyRef=useRef(false),requestRef=useRef(0);
  const [email,setEmail]=useState(""),[password,setPassword]=useState(""),[mode,setMode]=useState<"signin"|"signup">("signin"),[passwordProblem,setPasswordProblem]=useState(""),[serviceProblem,setServiceProblem]=useState("");
  const [account,setAccount]=useState<Account|null>(null),[status,setStatus]=useState(""),[loading,setLoading]=useState(true),[busy,setBusy]=useState(false);
  const [tab,setTab]=useState<"overview"|"settings">("overview"),[name,setName]=useState(""),[deleteText,setDeleteText]=useState(""),[listCount,setListCount]=useState(0),[discovery,setDiscovery]=useState(loadDiscoveryPreferences);
  const latest=useRef({mode,email,password});latest.current={mode,email,password};
  async function refresh(){
    try{
      const supabase=getSupabaseBrowser();if(!supabase){setStatus("Account sync is temporarily unavailable. You can still use Palevie for free.");return;}
      const params=new URLSearchParams(window.location.search),oauthError=params.get("error_description")||params.get("error");
      if(oauthError){setStatus(oauthError.slice(0,240));history.replaceState({},"","/account");}
      const code=params.get("code");if(code){const result=await supabase.auth.exchangeCodeForSession(code);history.replaceState({},"","/account");if(result.error){setStatus("That sign-in link could not be used. Please sign in again.");return;}}
      const {data,error}=await supabase.auth.getSession();if(error)throw error;const user=data.session?.user;
      if(!user){setAccount(null);return;}
      claimLocalData(user.id);
      // Only existing preference columns. Billing metadata is neither read nor trusted.
      const {data:remote,error:readError}=await supabase.from("profiles").select("color_profile,skin_profile").eq("id",user.id).maybeSingle();
      if(readError){setStatus("Signed in, but profile sync is temporarily unavailable. Your local data was not overwritten.");}
      else if(remote){
        const localColor=loadProfile(),localSkin=loadSkinProfile(),remoteColor=remote.color_profile as ColorProfile|null,remoteSkin=remote.skin_profile as SkinProfile|null,patch:Record<string,unknown>={};
        if(remoteColor&&typeof remoteColor.primaryType==="string"&&(!localColor||timestamp(remoteColor)>timestamp(localColor)))saveProfile(remoteColor);
        else if(localColor&&(!remoteColor||timestamp(localColor)>=timestamp(remoteColor))){patch.color_profile=localColor;patch.tone_profile=localColor.primaryType;}
        if(remoteSkin&&typeof remoteSkin==="object"&&(!localSkin||timestamp(remoteSkin)>timestamp(localSkin)))safeStorage.setItem("palevie-skin-profile-v1",JSON.stringify(remoteSkin));
        else if(localSkin&&(!remoteSkin||timestamp(localSkin)>=timestamp(remoteSkin)))patch.skin_profile=localSkin;
        if(Object.keys(patch).length){const {error:writeError}=await supabase.from("profiles").update({...patch,updated_at:new Date().toISOString()}).eq("id",user.id);if(writeError)setStatus("Signed in, but some profile changes could not sync. Your local data remains available.");}
      }
      if(!mounted.current)return;
      const displayName=typeof user.user_metadata?.display_name==="string"?user.user_metadata.display_name:"";
      if(displayName)updateMember({name:displayName,joinedAt:user.created_at,onboarded:true});
      setAccount({id:user.id,email:user.email||"Signed in",displayName,createdAt:user.created_at});setName(displayName);setEmail(user.email||"");setListCount(loadWishlist().length);setDiscovery(loadDiscoveryPreferences());
      void syncWishlist().catch(()=>{if(mounted.current)setStatus("Your saved list could not sync just now. Local items are still available.");});
    }catch{if(mounted.current)setStatus("Account sync could not complete. Please try signing in again.");}
    finally{if(mounted.current)setLoading(false);}
  }
  useEffect(()=>{mounted.current=true;document.body.classList.add("h2-clean");void refresh();const sync=()=>{setListCount(loadWishlist().length);setDiscovery(loadDiscoveryPreferences());};window.addEventListener(WISHLIST_EVENT,sync);window.addEventListener(DISCOVERY_EVENT,sync);return()=>{mounted.current=false;document.body.classList.remove("h2-clean");window.removeEventListener(WISHLIST_EVENT,sync);window.removeEventListener(DISCOVERY_EVENT,sync);};},[]);
  useEffect(()=>{if(account&&!account.displayName)router.replace("/account/setup");},[account,router]);
  async function perform(action:()=>Promise<void>){if(busyRef.current)return;busyRef.current=true;setBusy(true);try{await action();}catch{setStatus("That action could not complete. Please try again.");}finally{busyRef.current=false;if(mounted.current)setBusy(false);}}
  function passwordAuth(){void perform(async()=>{
    // New submit: drop every previous auth error before validating, so only this attempt's result is shown.
    setPasswordProblem("");setServiceProblem("");setStatus("");
    const supabase=getSupabaseBrowser();if(!supabase)return setStatus("Account service unavailable.");
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))return setStatus("Enter a valid email.");
    const submitted={mode,email,password},token=++requestRef.current;
    // A late response may only touch the form if the user is still looking at what they submitted.
    const fresh=()=>mounted.current&&token===requestRef.current&&latest.current.mode===submitted.mode&&latest.current.email===submitted.email&&latest.current.password===submitted.password;
    const fieldError=(message:string)=>{if(!fresh())return;setStatus("");setPasswordProblem(message);};
    const serviceError=(message:string)=>{if(!fresh())return;setStatus("");setServiceProblem(message);};
    if(mode==="signup"){const problem=newPasswordError(password);if(problem)return fieldError(problem);}
    track("signup_started",{method:mode==="signup"?"password_signup":"password_signin"});
    if(mode==="signup"){
      const {data,error}=await supabase.auth.signUp({email:email.trim(),password,options:{emailRedirectTo:`${window.location.origin}/account`}});
      if(error){const code=(error as {code?:unknown}).code;const message=authErrorMessage(error,"We could not create the account. Please try again.");if(code==="weak_password"||code==="same_password")return fieldError(message);if(code==="password_check_unavailable")return serviceError(message);if(fresh())setStatus(message);return;}
      if(data.session){track("signup_completed",{method:"password_signup"});setStatus("");await refresh();}else setStatus("Check your email for the confirmation link. Already registered? Use Sign in or reset your password.");
    }else{
      const {error}=await supabase.auth.signInWithPassword({email:email.trim(),password});
      if(error){
        // Only credential failures belong on the password field; throttling and service failures are form-level.
        const kind=signInErrorKind(error);
        if(kind==="rate_limit")return serviceError("Too many sign-in attempts. Please wait a moment and try again.");
        if(kind==="service")return serviceError("Sign-in is temporarily unavailable. Please check your connection and try again.");
        return fieldError("Email or password didn't match, or the account needs confirmation.");
      }
      setStatus("");await refresh();
    }
    if(mounted.current&&latest.current.password===submitted.password)setPassword("");
  });}
  function magicLink(){void perform(async()=>{setPasswordProblem("");setServiceProblem("");const supabase=getSupabaseBrowser();if(!supabase)return setStatus("Account service unavailable.");if(!email.includes("@"))return setStatus("Enter your email first.");const {error}=await supabase.auth.signInWithOtp({email:email.trim(),options:{emailRedirectTo:`${window.location.origin}/account`}});setStatus(error?error.message:"Check your email for the sign-in link.");});}
  function resetPassword(){void perform(async()=>{setPasswordProblem("");setServiceProblem("");const supabase=getSupabaseBrowser(),target=account?.email||email;if(!supabase||!target.includes("@"))return setStatus("Enter your email first.");const {error}=await supabase.auth.resetPasswordForEmail(target,{redirectTo:`${window.location.origin}/account/reset`});setStatus(error?error.message:"Check your email for the password-reset link.");});}
  function oauth(provider:"google"|"apple"){void perform(async()=>{const supabase=getSupabaseBrowser();if(!supabase)return setStatus("Account service unavailable.");const {error}=await supabase.auth.signInWithOAuth({provider,options:{redirectTo:`${window.location.origin}/auth/callback`,queryParams:{prompt:"select_account"}}});if(error)setStatus(error.message);});}
  function signOut(){void perform(async()=>{const supabase=getSupabaseBrowser();const result=await supabase?.auth.signOut({scope:"local"});if(result?.error)return setStatus("Sign-out could not complete. Please try again.");releaseLocalData();setAccount(null);setPassword("");setStatus("Signed out on this device.");});}
  function saveName(){void perform(async()=>{const supabase=getSupabaseBrowser(),next=cleanName(name);if(!supabase||!account||!next)return setStatus("Enter a nickname.");const {error}=await supabase.auth.updateUser({data:{display_name:next}});if(error)return setStatus(error.message);updateMember({name:next});setAccount({...account,displayName:next});setName(next);setStatus("Nickname saved.");});}
  function exportData(){void perform(async()=>{const supabase=getSupabaseBrowser(),session=supabase?(await supabase.auth.getSession()).data.session:null;let cloudHistory:unknown=null;let historyAvailable=false;if(session){const response=await fetch("/api/analyses",{headers:{authorization:`Bearer ${session.access_token}`},signal:AbortSignal.timeout(5000)});if(response.ok){cloudHistory=(await response.json()).items;historyAvailable=true;}}const local=Object.fromEntries(PERSONAL_STORAGE_KEYS.map(key=>[key,readStoredJson(key)]));const blob=new Blob([JSON.stringify({exportedAt:new Date().toISOString(),account,local,cloudHistory,cloudHistoryAvailable:historyAvailable},null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="palevie-my-data.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setStatus(historyAvailable?"Local data and cloud analysis history exported.":"Local data exported; cloud history was not available.");});}
  function deleteAccount(){void perform(async()=>{if(deleteText!=="DELETE")return;const supabase=getSupabaseBrowser(),session=supabase?(await supabase.auth.getSession()).data.session:null;if(!session)return setStatus("Sign in again before deleting your account.");const response=await fetch("/api/account/delete",{method:"POST",headers:{authorization:`Bearer ${session.access_token}`,"content-type":"application/json"},body:JSON.stringify({confirmation:"DELETE"})});const body=await response.json();if(!response.ok||!body.deleted)return setStatus(body.error||"Account deletion failed. Please contact the site operator.");await supabase?.auth.signOut({scope:"local"});releaseLocalData();setAccount(null);setDeleteText("");setStatus("Your account and account-linked records were deleted.");});}
  if(loading)return <div className="h2-card"><p className="h2-empty">Loading account…</p></div>;
  if(account&&!account.displayName)return <div className="h2-card"><p>Finishing your account setup…</p></div>;
  if(account)return <div className="ac"><div className="h2-top"><span className="h2-brand">Palevie</span><div className="h2-topbtns"><Link href="/wishlist" className="h2-ic" aria-label="My list">{NAV_ICON.heart}</Link></div></div><div className="h2-card"><div className="eyebrow">YOUR PALEVIE · FREE</div><h1>Hello, {account.displayName}.</h1><p>Your saved preferences and list, without a subscription.</p><div className="button-row"><button className="button secondary" type="button" onClick={()=>setTab("overview")}>Overview</button><button className="button secondary" type="button" onClick={()=>setTab("settings")}>Settings</button></div></div>{status&&<p role="status" className="notice">{status}</p>}
    {tab==="overview"?<><section className="h2-card"><h2>Your color exploration</h2><p>{discovery.source==="drape"?`${discovery.likedColors.length} liked colors saved from your comparisons.`:discovery.mood?`Selected mood: ${COLOR_MOODS[discovery.mood].label}.`:"Choose a makeup mood or compare colors beside your face."}</p><p className="microcopy">Exploratory preferences are stored on this browser. They are not a diagnosed color season.</p><div className="button-row"><Link className="button rose" href="/quiz">Color preferences</Link><Link className="button secondary" href="/quiz?mode=draping">Guided draping</Link></div></section><section className="h2-card"><h2>Your saved list</h2><p>{listCount} saved items on this browser. Account lists sync when a connection is available.</p><Link className="button rose" href="/wishlist">Open My List</Link></section><section className="h2-card"><h2>Your preferences</h2><div className="button-row">{MEMBER_STEPS.filter(s=>s.id!=="color").map(step=><Link className="button secondary" href={step.href} key={step.id}>{step.label}</Link>)}</div></section><section className="h2-card"><h2>History & discovery</h2><div className="button-row"><Link className="button secondary" href="/dashboard">Analysis history</Link><Link className="button secondary" href="/shop">Explore Shop</Link></div></section></>:<><section className="h2-card"><h2>Personal information</h2><p>{account.email}</p><label className="au-field"><span>Nickname</span><input maxLength={18} value={name} onChange={e=>setName(e.target.value)}/></label><div className="button-row"><button type="button" className="button rose" disabled={busy} onClick={saveName}>Save nickname</button><button type="button" className="button secondary" disabled={busy} onClick={resetPassword}>Reset password</button></div></section><section className="h2-card"><h2>Your data</h2><p>Export browser data and available cloud analysis history. Clearing this browser does not delete your cloud account.</p><div className="button-row"><button type="button" className="button secondary" disabled={busy} onClick={exportData}>Export my data</button><button type="button" className="button secondary" onClick={()=>{if(window.confirm("Clear saved personal data from this browser? Your cloud account stays intact.")){clearPersonalData();setStatus("Personal browser data cleared. Cloud records were not deleted.");}}}>Clear this browser</button></div></section><section className="h2-card"><h2>Delete account</h2><p>This permanently deletes your account and its linked profiles, list and history. Pseudonymous operational records are handled separately; contact support for privacy requests.</p><label className="au-field"><span>Type DELETE to confirm</span><input value={deleteText} onChange={e=>setDeleteText(e.target.value)} autoComplete="off"/></label><button type="button" className="button secondary" disabled={busy||deleteText!=="DELETE"} onClick={deleteAccount}>Delete my account</button></section><section className="h2-card"><button type="button" className="button secondary" disabled={busy} onClick={signOut}>Sign out on this device</button><p>{SUPPORT_EMAIL && <><a href={`mailto:${SUPPORT_EMAIL}`}>Contact support</a> · </>}<Link href="/privacy">Privacy</Link></p></section></>}
  </div>;
  return <div className="au"><div className="h2-top"><span className="h2-brand">Palevie</span></div><div className="au-head"><h1>{mode==="signup"?"Create your free account":"Welcome back"}</h1><p>Keep your profiles and list together. Sign-in is optional; no payment is required.</p></div><div className="au-toggle"><button type="button" className={mode==="signin"?"on":""} onClick={()=>{setMode("signin");setStatus("");setPasswordProblem("");setServiceProblem("");}}>Sign in</button><button type="button" className={mode==="signup"?"on":""} onClick={()=>{setMode("signup");setStatus("");setPasswordProblem("");setServiceProblem("");}}>Sign up</button></div><form className="h2-card au-card" onSubmit={e=>{e.preventDefault();passwordAuth();}}>{process.env.NEXT_PUBLIC_ENABLE_GOOGLE_AUTH==="1"&&<button type="button" className="au-social" disabled={busy} onClick={()=>oauth("google")}>Continue with Google</button>}{process.env.NEXT_PUBLIC_ENABLE_APPLE_AUTH==="1"&&<button type="button" className="au-social" disabled={busy} onClick={()=>oauth("apple")}>Continue with Apple</button>}<label className="au-field"><span>Email</span><input type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label className="au-field"><span>Password</span><input type="password" autoComplete={mode==="signup"?"new-password":"current-password"} value={password} onChange={e=>{setPassword(e.target.value);setPasswordProblem("");}} aria-invalid={passwordProblem?true:undefined} aria-describedby={passwordProblem?"account-pw-error":mode==="signup"?"account-pw-help":undefined} required/></label>{mode==="signup"&&<p id="account-pw-help" className="microcopy">{NEW_PASSWORD_HELP}</p>}{passwordProblem&&<p id="account-pw-error" role="alert" className="error-text">{passwordProblem}</p>}{serviceProblem&&<p id="account-service-error" role="alert" className="error-text">{serviceProblem}</p>}<button className="button rose" type="submit" disabled={busy}>{busy?"Working…":mode==="signup"?"Create free account":"Sign in"}</button><div className="button-row"><button type="button" className="text-button" disabled={busy} onClick={resetPassword}>Forgot password?</button><button type="button" className="text-button" disabled={busy} onClick={magicLink}>Email me a sign-in link</button></div>{status&&<p role="status" className="notice">{status}</p>}</form><p className="microcopy"><Link href="/quiz">Continue without an account</Link> · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></p></div>;
}
