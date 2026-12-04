/* Regression: signing out clears account identity while preserving device attribution. No network. */
const assert=require("node:assert/strict");
const {runtime,browser}=require("./free-service-test-runtime.cjs");
const win=browser(),dispatched=[];
win.dispatchEvent=e=>{dispatched.push(e.type);return true;};
const seed={"palevie-local-owner-v1":"user-1","palevie-member-v1":JSON.stringify({name:"Sung"}),"palevie-profile-v1":"profile","palevie-wishlist-v1":"[]","palevie-visitor-v1":"visitor","palevie-attribution-first-v1":"first-touch","palevie-attribution-last-v1":"last-touch","palevie-events-v1":"events"};
for(const [k,v] of Object.entries(seed))win.localStorage.setItem(k,v);
const {releaseLocalData}=runtime({window:win}).load("lib/localOwner.ts");
releaseLocalData();
const get=k=>win.localStorage.getItem(k);
let checks=0;
function check(name,fn){fn();checks++;console.log("PASS logout: "+name);}
check("member identity is cleared",()=>assert.equal(get("palevie-member-v1"),null));
check("personal profile and wishlist are cleared",()=>{assert.equal(get("palevie-profile-v1"),null);assert.equal(get("palevie-wishlist-v1"),null);});
check("local owner stamp is cleared",()=>assert.equal(get("palevie-local-owner-v1"),null));
check("member and wishlist listeners are notified",()=>{assert(dispatched.includes("palevie:member"));assert(dispatched.includes("palevie-wishlist-changed"));});
check("visitor id and attribution remain",()=>{assert.equal(get("palevie-visitor-v1"),"visitor");assert.equal(get("palevie-attribution-first-v1"),"first-touch");assert.equal(get("palevie-attribution-last-v1"),"last-touch");});
check("device event log remains",()=>assert.equal(get("palevie-events-v1"),"events"));
console.log("ALL LOGOUT TESTS PASSED ("+checks+")");
