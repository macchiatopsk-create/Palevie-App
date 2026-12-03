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
  assert.equal(policy.newPasswordError(strong),null);assert(policy.NEW_PASSWORD_HELP.includes('12'));
 });
 await test('auth error text is readable and never serialized objects',()=>{
  const m=policy.authErrorMessage;
  assert.equal(m({message:'Temporary failure'},'fb'),'Temporary failure');
  for(const bad of [{},null,undefined,'{}',{message:''},{message:'{"a":1}'},{message:'[object Object]'},{message:'x'.repeat(300)},{get message(){throw Error('x');}}])assert.equal(m(bad,'fb'),'fb');
 });
 await test('camera error reasons are whitelisted, cross-realm safe and leak nothing',()=>{
  const r=camera.cameraErrorReason;
  assert.equal(r({name:'NotAllowedError'}),'NotAllowedError');assert.equal(r({name:'PermissionDeniedError'}),'NotAllowedError');
  assert.equal(r({name:'DevicesNotFoundError'}),'NotFoundError');assert.equal(r({name:'TrackStartError'}),'NotReadableError');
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
  for(const [name,expected,reason] of [['NotAllowedError','Camera access was blocked','NotAllowedError'],['PermissionDeniedError','Camera access was blocked','NotAllowedError'],['NotFoundError','No camera was found','NotFoundError'],['NotReadableError','in use by another app','NotReadableError'],['Weird','could not start','camera_error']]){
   const h=harness('components/CameraDrape.tsx',props,{getUserMedia:()=>Promise.reject(error(name))});
   h.find('button','Turn on front camera').props.onClick();await h.settle();
   assert(h.text().includes(expected),name+': '+h.text());assert(h.nodes().some(n=>n.props.role==='alert'));h.find('button','Use a mirror instead');
   assert.deepEqual(h.events.filter(e=>e.name==='drape_camera_error').map(e=>e.properties.reason),[reason]);
   assert(!JSON.stringify(h.events).includes('private-detail'));h.unmount();
  }
 });
 await test('camera: over-constrained request retries once with plain video; denial is not retried',async()=>{
  const stream=cameraStream();let calls=[];
  const h=harness('components/CameraDrape.tsx',props,{getUserMedia:c=>{calls.push(c);return calls.length===1?Promise.reject(error('OverconstrainedError')):Promise.resolve(stream);}});
  h.find('button','Turn on front camera').props.onClick();await h.settle();assert.equal(calls.length,2);assert.equal(calls[1].video,true);assert.equal(calls[1].audio,false);h.find('video');h.unmount();assert.equal(stream.track.stops,1);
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
 await test('camera: mute disables rating and unmute recovers it without a new request',async()=>{
  const stream=cameraStream();let calls=0;
  const h=harness('components/CameraDrape.tsx',props,{getUserMedia:()=>{calls++;return Promise.resolve(stream);}});
  h.find('button','Turn on front camera').props.onClick();await h.settle();h.find('video').props.onPlaying();h.flush();assert.equal(h.find('button','Looks better').props.disabled,false);
  stream.track.muted=true;stream.track.emit('mute');h.flush();assert.equal(h.find('button','Looks better').props.disabled,true);
  stream.track.muted=false;stream.track.emit('unmute');h.flush();assert.equal(h.find('button','Looks better').props.disabled,false);assert.equal(calls,1);h.unmount();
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
