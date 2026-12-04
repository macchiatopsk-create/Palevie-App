/* Deterministic mobile password/camera recovery checks (no browser, no network).
 * Ported from the old browser journey into the hook/DOM harness used by the
 * other build-gated tests. Not a physical-device or real-camera test. */
const assert=require('node:assert/strict');
const {runtime,source}=require('./free-service-test-runtime.cjs');
const {harness,deferred,cameraStream}=require('./component-test-harness.cjs');
const policy=runtime().load('lib/passwordPolicy.ts'),camera=runtime().load('lib/cameraPlayback.ts');
const strong='Orchid picnic beneath 7 stars';
let count=0;
async function test(name,fn){await fn();count++;console.log('PASS mobile journey: '+name);}
const props={colors:[{label:'Rose',hex:'#B08699'}],side:0,onSide(){},onPick(){},onCant(){},onUseMirror(){}};
const error=name=>Object.assign(Error('private-detail'),{name});
(async()=>{
 await test('new-password policy rejects short, common and repeated passwords but accepts a passphrase',()=>{
  for(const bad of ['short','Password123456!','abcdabcdabcd','123456789012'])assert(policy.newPasswordError(bad),bad);
  assert.equal(policy.newPasswordError(strong),null);
  // Symbol/space padding must not erase a repeated pattern before it is checked.
  for(const bad of ['!'.repeat(12),' '.repeat(12),'@'.repeat(16),'!@#$!@#$!@#$','-_-_-_-_-_-_','ab!ab!ab!ab!','😀'.repeat(12),'👍🏽'.repeat(6),'😀😁😂🤣😀😁😂🤣😀😁😂🤣'])assert(policy.newPasswordError(bad),JSON.stringify(bad));
  for(const good of ['correct-horse-battery!','Tr0ub4dor&3-xkcd..','a!b@c#d$e%f^g&','hello world, again!','😀😁😂🤣😃😄😅😆😉😊😋😎'])assert.equal(policy.newPasswordError(good),null,good);assert(policy.NEW_PASSWORD_HELP.includes('12'));
 });
 await test('auth error text is readable and never serialized objects',()=>{
  const m=policy.authErrorMessage;
  assert.equal(m({message:'Temporary failure'},'fb'),'Temporary failure');
  for(const bad of [{},null,undefined,'{}',{message:''},{message:'{"a":1}'},{message:'[object Object]'},{message:'x'.repeat(300)},{get message(){throw Error('x');}}])assert.equal(m(bad,'fb'),'fb');
 });
 await test('camera error reasons are whitelisted, cross-realm safe and leak nothing',()=>{
  const r=camera.cameraErrorReason;
  assert.equal(r({name:'NotAllowedError'}),'NotAllowedError');assert.equal(r({name:'PermissionDeniedError'}),'NotAllowedError');
  assert.equal(r({name:'DevicesNotFoundError'}),'NotFoundError');assert.equal(r({name:'TrackStartError'}),'NotReadableError');assert.equal(r({name:'ConstraintNotSatisfiedError'}),'OverconstrainedError');
  for(const bad of [null,undefined,'private-message',{name:'private-message'},{get name(){throw Error('x');}}])assert.equal(r(bad),'camera_error');
 });
 await test('reset: policy failure is an accessible alert and makes no Auth request',async()=>{
  let updates=0;const supabase={auth:{getSession:()=>Promise.resolve({data:{session:{}},error:null}),onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}}),updateUser:()=>{updates++;return Promise.resolve({error:null});}}};
  const h=harness('components/ResetPasswordClient.tsx',{},{supabase});await h.settle();
  const set=(i,v)=>h.nodes().filter(n=>n.type==='input')[i].props.onChange({target:{value:v}});
  set(0,'Password123456!');set(1,'Password123456!');h.flush();h.find('form').props.onSubmit({preventDefault(){}});await h.settle();
  const alert=h.nodes().find(n=>n.props.role==='alert');assert(alert&&h.text().includes('too easy to guess'));assert.equal(updates,0);
  const input=h.nodes().find(n=>n.type==='input');assert.equal(input.props['aria-invalid'],true);assert.equal(input.props['aria-describedby'],alert.props.id);
  set(0,strong);h.flush();assert(!h.nodes().some(n=>n.props.role==='alert'),'editing clears the error');
  set(1,'different');h.find('form').props.onSubmit({preventDefault(){}});await h.settle();assert(h.text().includes("don't match"));assert.equal(updates,0);h.unmount();
 });
 await test('reset: failed or empty Auth error shows a readable alert and unlocks the form',async()=>{
  for(const failure of [{message:'Temporary test failure'},{}]){
   const supabase={auth:{getSession:()=>Promise.resolve({data:{session:{}},error:null}),onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}}),updateUser:()=>Promise.resolve({error:failure})}};
   const h=harness('components/ResetPasswordClient.tsx',{},{supabase});await h.settle();
   h.nodes().filter(n=>n.type==='input').forEach(n=>n.props.onChange({target:{value:strong}}));h.flush();
   h.find('form').props.onSubmit({preventDefault(){}});await h.settle();
   const text=h.text();assert(text.includes(failure.message||'We could not confirm the password change'));assert(!text.includes('{}'));
   assert(h.nodes().some(n=>n.props.role==='alert'));assert.equal(h.find('button','Save new password').props.disabled,false);assert(!text.includes('is saved'));h.unmount();
  }
 });
 await test('camera: denied, legacy-denied, missing and busy devices give specific mirror-ready alerts',async()=>{
  for(const [name,expected,reason] of [['NotAllowedError','Camera access was blocked','NotAllowedError'],['PermissionDeniedError','Camera access was blocked','NotAllowedError'],['NotFoundError','No camera was found','NotFoundError'],['NotReadableError','could not be read','NotReadableError'],['Weird','could not start','camera_error']]){
   const h=harness('components/CameraDrape.tsx',props,{getUserMedia:()=>Promise.reject(error(name))});
   h.find('button','Turn on front camera').props.onClick();await h.settle();
   assert(h.text().includes(expected),name+': '+h.text());assert(h.nodes().some(n=>n.props.role==='alert'));h.find('button','Use a mirror instead');
   assert.deepEqual(h.events.filter(e=>e.name==='drape_camera_error').map(e=>e.properties.reason),[reason]);
   assert(!JSON.stringify(h.events).includes('private-detail'));if(name==='NotReadableError')assert(!h.text().includes('in use by another app'),'must not assert a cause');h.unmount();
  }
 });
 await test('camera: over-constrained request retries once with plain video; denial is not retried',async()=>{
  const stream=cameraStream();let calls=[];
  const h=harness('components/CameraDrape.tsx',props,{getUserMedia:c=>{calls.push(c);return calls.length===1?Promise.reject(error('OverconstrainedError')):Promise.resolve(stream);}});
  h.find('button','Turn on front camera').props.onClick();await h.settle();assert.equal(calls.length,2);assert.equal(calls[1].video.facingMode,'user','front-camera preference is kept');assert.equal(calls[1].video.width,undefined);assert.equal(calls[1].video.height,undefined);assert.equal(calls[1].audio,false);h.find('video');h.unmount();assert.equal(stream.track.stops,1);
  for(const legacy of ['ConstraintNotSatisfiedError']){const s2=cameraStream();let c2=[];
   const hl=harness('components/CameraDrape.tsx',props,{getUserMedia:c=>{c2.push(c);return c2.length===1?Promise.reject(error(legacy)):Promise.resolve(s2);}});
   hl.find('button','Turn on front camera').props.onClick();await hl.settle();assert.equal(c2.length,2,legacy+' retries without size hints');assert.equal(c2[1].video.width,undefined);hl.find('video');hl.unmount();}
  calls=[];const h2=harness('components/CameraDrape.tsx',props,{getUserMedia:c=>{calls.push(c);return Promise.reject(error('NotAllowedError'));}});
  h2.find('button','Turn on front camera').props.onClick();await h2.settle();assert.equal(calls.length,1);h2.unmount();
 });
 await test('camera: track end surfaces an error and releases the stream; retry starts a new request',async()=>{
  const stream=cameraStream();let calls=0;
  const h=harness('components/CameraDrape.tsx',props,{getUserMedia:()=>{calls++;return Promise.resolve(stream);}});
  h.find('button','Turn on front camera').props.onClick();await h.settle();h.find('video').props.onPlaying();h.flush();
  stream.track.emit('ended');await h.settle();assert(h.text().includes('The camera stopped'));assert(h.nodes().some(n=>n.props.role==='alert'));assert.equal(stream.track.stops>=1,true);
  h.find('button','Turn on front camera').props.onClick();await h.settle();assert.equal(calls,2);h.unmount();
 });
 await test('camera: mute disables rating and playback evidence after unmute recovers it without a new request',async()=>{
  const stream=cameraStream();let calls=0;
  const h=harness('components/CameraDrape.tsx',props,{getUserMedia:()=>{calls++;return Promise.resolve(stream);}});
  h.find('button','Turn on front camera').props.onClick();await h.settle();h.find('video').props.onPlaying();h.flush();assert.equal(h.find('button','Looks better').props.disabled,false);
  stream.track.muted=true;stream.track.emit('mute');h.flush();assert.equal(h.find('button','Looks better').props.disabled,true);
  stream.track.muted=false;stream.track.emit('unmute');h.flush();
  assert.equal(h.find('button','Looks better').props.disabled,true,'unmute alone is not playback evidence');
  h.find('video').props.onPlaying();h.flush();assert.equal(h.find('button','Looks better').props.disabled,false);assert.equal(calls,1);h.unmount();
 });

 await test('camera: unmute without real playback neither enables rating nor records a start',async()=>{
  const stream=cameraStream();const h=harness('components/CameraDrape.tsx',props,{getUserMedia:()=>Promise.resolve(stream)});
  h.find('button','Turn on front camera').props.onClick();await h.settle();
  h.find('video').props.onWaiting();stream.track.emit('unmute');h.flush();
  assert.equal(h.find('button','Looks better').props.disabled,true);assert(!h.events.some(e=>e.name==='drape_camera_started'));
  h.video.requestVideoFrameCallback=cb=>{h.video.frame=cb;};stream.track.muted=true;stream.track.emit('mute');stream.track.muted=false;stream.track.emit('unmute');h.flush();
  assert.equal(h.find('button','Looks better').props.disabled,true,'still waiting for a frame');
  h.video.frame();h.flush();assert.equal(h.find('button','Looks better').props.disabled,false,'a presented frame is playback evidence');
  assert.equal(h.events.filter(e=>e.name==='drape_camera_started').length,1);h.unmount();
 });
 await test('camera: a cancelled or unmounted request is not retried after a late OverconstrainedError',async()=>{
  for(const how of ['mirror','unmount']){
   const first=deferred();const calls=[];
   const h=harness('components/CameraDrape.tsx',props,{getUserMedia:c=>{calls.push(c);return calls.length===1?first.promise:Promise.resolve(cameraStream());}});
   h.find('button','Turn on front camera').props.onClick();await h.settle();assert.equal(calls.length,1);
   if(how==='mirror')h.find('button','Use a mirror instead').props.onClick();else h.unmount();
   first.reject(error('OverconstrainedError'));await h.settle();
   assert.equal(calls.length,1,how+': no second getUserMedia after cancel');if(how==='mirror')h.unmount();
  }
 });
 await test('account: recovery actions clear a previous sign-in error; existing short passwords still sign in',async()=>{
  const calls={signIn:0,signUp:0,reset:0,otp:0};
  const supabase={auth:{getSession:()=>Promise.resolve({data:{session:null},error:null}),signInWithPassword:()=>{calls.signIn++;return Promise.resolve({error:{message:'bad'}});},signUp:()=>{calls.signUp++;return Promise.resolve({data:{},error:null});},resetPasswordForEmail:()=>{calls.reset++;return Promise.resolve({error:null});},signInWithOtp:()=>{calls.otp++;return Promise.resolve({error:null});}}};
  const h=harness('components/AccountClient.tsx',{},{supabase,window:{location:{search:'',origin:'https://example.test'}}});await h.settle();
  const type=(i,v)=>h.nodes().filter(n=>n.type==='input')[i].props.onChange({target:{value:v}});
  const submit=async()=>{h.find('form').props.onSubmit({preventDefault(){}});await h.settle();};
  type(0,'user@example.test');type(1,'oldpw1');h.flush();
  await submit();assert.equal(calls.signIn,1,'short legacy password reaches Auth sign-in');assert.equal(calls.signUp,0);
  assert(h.nodes().some(n=>n.props.role==='alert'),'sign-in error shown');
  h.find('button','Forgot password?').props.onClick();await h.settle();
  assert.equal(calls.reset,1);assert(!h.nodes().some(n=>n.props.role==='alert'),'stale sign-in alert cleared');
  assert(!h.nodes().some(n=>n.type==='input'&&n.props['aria-invalid']),'input no longer invalid');assert(h.text().includes('password-reset link'));
  await submit();assert(h.nodes().some(n=>n.props.role==='alert'));
  h.find('button','Email me a sign-in link').props.onClick();await h.settle();assert.equal(calls.otp,1);assert(!h.nodes().some(n=>n.props.role==='alert'),'magic link clears it too');
  h.find('button','Sign up').props.onClick();h.flush();type(1,'oldpw1');h.flush();await submit();
  assert.equal(calls.signUp,0,'same short password is rejected for sign-up before Auth');assert.equal(calls.signIn,2);
  assert(h.text().includes('at least 12'));
  type(1,'!'.repeat(12));h.flush();await submit();assert.equal(calls.signUp,0,'symbol-only password rejected before Auth');h.unmount();
 });
 await test('reset: symbol-padded passwords are rejected before Auth; service errors are not field errors',async()=>{
  let updates=0,result={error:null};const supabase={auth:{getSession:()=>Promise.resolve({data:{session:{}},error:null}),onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}}),updateUser:()=>{updates++;return Promise.resolve(result);}}};
  const h=harness('components/ResetPasswordClient.tsx',{},{supabase});await h.settle();
  const set=(i,v)=>h.nodes().filter(n=>n.type==='input')[i].props.onChange({target:{value:v}});
  const submit=async()=>{h.find('form').props.onSubmit({preventDefault(){}});await h.settle();};
  set(0,'!'.repeat(12));set(1,'!'.repeat(12));h.flush();await submit();assert.equal(updates,0);assert(h.text().includes('too easy to guess'));
  set(0,strong);set(1,strong);h.flush();
  result={error:{code:'password_check_unavailable',message:'Password check is temporarily unavailable'}};await submit();assert.equal(updates,1);
  assert(h.text().includes('temporarily unavailable'));assert(h.nodes().some(n=>n.props.role==='alert'));
  assert(h.nodes().filter(n=>n.type==='input').every(n=>!n.props['aria-invalid']),'service error must not mark inputs invalid');
  set(0,strong+'!');h.flush();assert(h.text().includes('temporarily unavailable'),'editing input does not hide a service error');
  set(1,strong+'!');h.flush();updates=0;
  result={error:{code:'weak_password',message:'Password is too weak'}};await submit();
  assert.equal(updates,1,'matching inputs must actually reach updateUser');
  assert(h.nodes().filter(n=>n.type==='input').every(n=>n.props['aria-invalid']===true),'policy error from Auth is a field error');
  assert(h.text().includes('too weak')&&!h.text().includes('temporarily unavailable'));
  set(0,strong+'?');h.flush();assert(!h.text().includes('too weak'),'editing clears a field error');h.unmount();
 });
 await test('reset: a new submit that fails local validation clears a stale service error',async()=>{
  const supabase={auth:{getSession:()=>Promise.resolve({data:{session:{}},error:null}),onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}}),updateUser:()=>Promise.resolve({error:{code:'password_check_unavailable',message:'Password check is temporarily unavailable'}})}};
  const h=harness('components/ResetPasswordClient.tsx',{},{supabase});await h.settle();
  const set=(i,v)=>h.nodes().filter(n=>n.type==='input')[i].props.onChange({target:{value:v}});
  const submit=async()=>{h.find('form').props.onSubmit({preventDefault(){}});await h.settle();};
  set(0,strong);set(1,strong);h.flush();await submit();assert(h.text().includes('temporarily unavailable'));
  set(1,'different');h.flush();assert(h.text().includes('temporarily unavailable'),'editing keeps it');
  await submit();assert(h.text().includes("don't match"));assert(!h.text().includes('temporarily unavailable'),'stale service alert cleared');
  assert.equal(h.nodes().filter(n=>n.props.role==='alert').length,1,'only one alert');h.unmount();
 });
 await test('account: sign-up service failure is a form alert, not a field error; weak_password is a field error',async()=>{
  let result={data:{},error:{code:'password_check_unavailable',message:'Password check is temporarily unavailable'}};
  const supabase={auth:{getSession:()=>Promise.resolve({data:{session:null},error:null}),signUp:()=>Promise.resolve(result)}};
  const h=harness('components/AccountClient.tsx',{},{supabase,window:{location:{search:'',origin:'https://example.test'}}});await h.settle();
  const type=(i,v)=>h.nodes().filter(n=>n.type==='input')[i].props.onChange({target:{value:v}});
  const submit=async()=>{h.find('form').props.onSubmit({preventDefault(){}});await h.settle();};
  const invalid=()=>h.nodes().filter(n=>n.type==='input').some(n=>n.props['aria-invalid']);
  h.find('button','Sign up').props.onClick();h.flush();type(0,'user@example.test');type(1,strong);h.flush();await submit();
  assert(h.nodes().some(n=>n.props.role==='alert'&&String(n.children||n.props.children).includes('temporarily unavailable')),'service alert shown');
  assert(!invalid(),'valid password must not be marked invalid');
  type(1,strong+'!');h.flush();assert(h.text().includes('temporarily unavailable'),'editing keeps the retry message');
  result={data:{},error:{code:'weak_password',message:'Password is too weak'}};await submit();
  assert(invalid(),'weak_password marks the field');assert(!h.text().includes('temporarily unavailable'));h.unmount();
 });
 await test('camera: unmute resume refused with NotAllowedError keeps the healthy track and the manual resume button',async()=>{
  const stream=cameraStream();const h=harness('components/CameraDrape.tsx',props,{getUserMedia:()=>Promise.resolve(stream)});
  h.find('button','Turn on front camera').props.onClick();await h.settle();h.find('video').props.onPlaying();h.flush();
  h.video.play=()=>Promise.reject(error('NotAllowedError'));stream.track.muted=true;stream.track.emit('mute');stream.track.muted=false;stream.track.emit('unmute');await h.settle();
  assert.equal(stream.track.stops,0,'track must stay running');assert(!h.nodes().some(n=>n.props.role==='alert'),'no error screen');
  h.find('button','Tap to show camera');assert.equal(h.find('button','Looks better').props.disabled,true);
  h.video.play=()=>{h.video.paused=false;return Promise.resolve();};h.find('button','Tap to show camera').props.onClick();await h.settle();h.find('video').props.onPlaying();h.flush();
  assert.equal(h.find('button','Looks better').props.disabled,false);
  h.video.play=()=>Promise.reject(error('AbortError'));stream.track.emit('unmute');await h.settle();assert(h.text().includes('could not play'),'other play errors still fail');h.unmount();
 });
 await test('camera: a manual "Tap to show camera" play that is also refused releases the track and offers restart or mirror',async()=>{
  const stream=cameraStream();let calls=0;const h=harness('components/CameraDrape.tsx',props,{getUserMedia:()=>{calls++;return Promise.resolve(stream);}});
  h.find('button','Turn on front camera').props.onClick();await h.settle();h.find('video').props.onPlaying();h.flush();
  h.video.play=()=>Promise.reject(error('NotAllowedError'));stream.track.muted=true;stream.track.emit('mute');stream.track.muted=false;stream.track.emit('unmute');await h.settle();
  assert.equal(stream.track.stops,0,'automatic refusal keeps the track');
  h.find('button','Tap to show camera').props.onClick();await h.settle();
  assert.equal(stream.track.stops,1,'manual refusal releases the track');assert(h.nodes().some(n=>n.props.role==='alert'),'error is shown');
  assert(!h.nodes().some(n=>n.type==='button'&&String(n.children||n.props.children).includes('Tap to show camera')),'no dead resume button');
  h.find('button','Turn on front camera');h.find('button','Use a mirror instead');
  assert.deepEqual(h.events.filter(e=>e.name==='drape_camera_error').map(e=>e.properties.reason),['play_failed']);h.unmount();
 });
 await test('account: rate-limit, network and service sign-in errors are form alerts; only credential errors mark the password',async()=>{
  let failure;const supabase={auth:{getSession:()=>Promise.resolve({data:{session:null},error:null}),signInWithPassword:()=>Promise.resolve({error:failure})}};
  const h=harness('components/AccountClient.tsx',{},{supabase,window:{location:{search:'',origin:'https://example.test'}}});await h.settle();
  const type=(i,v)=>h.nodes().filter(n=>n.type==='input')[i].props.onChange({target:{value:v}});
  const submit=async()=>{h.find('form').props.onSubmit({preventDefault(){}});await h.settle();};
  const invalid=()=>h.nodes().filter(n=>n.type==='input').some(n=>n.props['aria-invalid']);
  type(0,'user@example.test');type(1,'oldpw1');h.flush();
  for(const f of [{code:'over_request_rate_limit',status:429,message:'rate'},{status:429,message:'rate'},{name:'AuthRetryableFetchError',status:0,message:'Failed to fetch'},{status:503,message:'down'},{code:'unexpected_failure',status:500,message:'x'}]){
   failure=f;await submit();assert(!invalid(),JSON.stringify(f)+' must not mark the password invalid');
   assert(h.nodes().some(n=>n.props.role==='alert'&&n.props.id==='account-service-error'),JSON.stringify(f)+' form-level alert');assert(!h.text().includes("didn't match"));
  }
  failure={code:'over_request_rate_limit',status:429,message:'rate'};await submit();assert(h.text().includes('wait'));
  failure={code:'invalid_credentials',status:400,message:'Invalid login credentials'};await submit();
  assert(invalid(),'credential error marks the password');assert(h.text().includes("didn't match"));assert(!h.nodes().some(n=>n.props.id==='account-service-error'),'stale service alert cleared');
  failure={code:'email_not_confirmed',status:400,message:'x'};await submit();assert(invalid());h.unmount();
 });
 await test('account: a late sign-up response does not mark the current sign-in password invalid',async()=>{
  const pending=deferred();const supabase={auth:{getSession:()=>Promise.resolve({data:{session:null},error:null}),signUp:()=>pending.promise}};
  const h=harness('components/AccountClient.tsx',{},{supabase,window:{location:{search:'',origin:'https://example.test'}}});await h.settle();
  const type=(i,v)=>h.nodes().filter(n=>n.type==='input')[i].props.onChange({target:{value:v}});
  const invalid=()=>h.nodes().filter(n=>n.type==='input').some(n=>n.props['aria-invalid']);
  h.find('button','Sign up').props.onClick();h.flush();type(0,'user@example.test');type(1,strong);h.flush();
  h.find('form').props.onSubmit({preventDefault(){}});await h.settle();
  h.find('button','Sign in').props.onClick();h.flush();type(1,'another-password-1');h.flush();
  pending.resolve({data:{},error:{code:'weak_password',message:'Password is too weak'}});await h.settle();
  assert(!invalid(),'stale field error must not mark the new input');assert(!h.text().includes('too weak'),'stale message not shown');
  // Control: when mode and values still match, the field error is applied.
  const p2=deferred();supabase.auth.signUp=()=>p2.promise;
  h.find('button','Sign up').props.onClick();h.flush();type(1,strong+'!');h.flush();h.find('form').props.onSubmit({preventDefault(){}});await h.settle();
  p2.resolve({data:{},error:{code:'weak_password',message:'Password is too weak'}});await h.settle();assert(invalid(),'matching response still marks the field');h.unmount();
 });
 await test('account: a new submit clears previous password and service errors even when email validation fails',async()=>{
  let failure={code:'invalid_credentials',status:400,message:'x'};
  const supabase={auth:{getSession:()=>Promise.resolve({data:{session:null},error:null}),signInWithPassword:()=>Promise.resolve({error:failure})}};
  const h=harness('components/AccountClient.tsx',{},{supabase,window:{location:{search:'',origin:'https://example.test'}}});await h.settle();
  const type=(i,v)=>h.nodes().filter(n=>n.type==='input')[i].props.onChange({target:{value:v}});
  const submit=async()=>{h.find('form').props.onSubmit({preventDefault(){}});await h.settle();};
  const invalid=()=>h.nodes().filter(n=>n.type==='input').some(n=>n.props['aria-invalid']);
  type(0,'user@example.test');type(1,'oldpw1');h.flush();await submit();assert(invalid());
  type(0,'user@intranet');h.flush();await submit();
  assert(h.text().includes('valid email'));assert(!invalid(),'stale password error cleared');assert(!h.text().includes("didn't match"));
  failure={code:'over_request_rate_limit',status:429,message:'x'};type(0,'user@example.test');h.flush();await submit();assert(h.nodes().some(n=>n.props.id==='account-service-error'));
  type(0,'user@intranet');h.flush();await submit();assert(!h.nodes().some(n=>n.props.id==='account-service-error'),'stale service alert cleared');assert(h.text().includes('valid email'));h.unmount();
 });
 await test('camera: hiding the page releases the stream and returns to a retryable start screen',async()=>{
  const stream=cameraStream();let calls=0;
  const h=harness('components/CameraDrape.tsx',props,{getUserMedia:()=>{calls++;return Promise.resolve(stream);}});
  h.find('button','Turn on front camera').props.onClick();await h.settle();h.find('video').props.onPlaying();h.flush();
  h.doc.visibilityState='hidden';h.doc.emit('visibilitychange');h.flush();assert.equal(stream.track.stops,1);h.find('button','Turn on front camera');
  h.doc.visibilityState='visible';h.doc.emit('visibilitychange');h.flush();h.find('button','Turn on front camera').props.onClick();await h.settle();assert.equal(calls,2);h.unmount();
 });
 await test('source invariants: account form uses the shared policy, alerts and accessibility hooks',()=>{
  const a=source('components/AccountClient.tsx'),r=source('components/ResetPasswordClient.tsx'),c=source('components/CameraDrape.tsx');
  assert(a.includes('newPasswordError(password)')&&!a.includes('password.length<8'));
  assert(a.includes('id="account-pw-error" role="alert"')&&a.includes('aria-invalid'));
  assert(r.includes('newPasswordError(pw)')&&r.includes('role="alert"')&&r.includes('aria-describedby'));
  assert(c.includes('cameraErrorReason(')&&!c.includes('instanceof DOMException'));
  assert(a.includes('signInWithPassword({email:email.trim(),password})'),'existing-password sign-in must not apply the new-password policy');
 });
 console.log('MOBILE_JOURNEY_PASS tests='+count+' browser=simulated physical_device=false');
})().catch(e=>{console.error('MOBILE_JOURNEY_FAILED',e.stack||e);process.exitCode=1;});
