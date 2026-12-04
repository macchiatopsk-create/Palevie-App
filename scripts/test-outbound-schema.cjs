/* Static: every column the /go/ routes insert into outbound_clicks must exist in supabase/schema.sql and a migration. */
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path");
const {source}=require("./free-service-test-runtime.cjs");
const root=path.resolve(__dirname,"..");
const schema=source("supabase/schema.sql");
const m=schema.match(/create table if not exists public\.outbound_clicks\s*\(([\s\S]*?)\n\);/);
assert(m,"outbound_clicks table not found in schema.sql");
const cols=new Set(m[1].split("\n").map(l=>l.trim().match(/^([a-z_]+)\s/)).filter(Boolean).map(x=>x[1]));
const migDir=path.join(root,"supabase/migrations");
const migrations=fs.readdirSync(migDir).filter(f=>f.endsWith(".sql")).map(f=>fs.readFileSync(path.join(migDir,f),"utf8")).join("\n");
let checks=0;
for(const file of ["app/go/[offerId]/route.ts","app/go/search/route.ts"]){
  const src=source(file),call=src.match(/scheduleOutboundLog\(request,\{([\s\S]*?)\}\);/);
  assert(call,"no scheduleOutboundLog row in "+file);
  // top-level keys of the row literal (strip nested attribution object)
  const body=call[1].replace(/attribution:\{[^}]*\}/,"attribution:0");
  const keys=[...body.matchAll(/(?:^|,)\s*([a-z_]+)\s*:/g)].map(x=>x[1]);
  assert(keys.length>=5,"parsed too few keys in "+file+": "+keys);
  for(const k of keys){
    assert(cols.has(k),`${file} inserts "${k}" but supabase/schema.sql outbound_clicks has no such column`);
    checks++;
  }
}
assert(/alter table public\.outbound_clicks\s+add column if not exists tone_id/i.test(migrations),"no migration adds outbound_clicks.tone_id");
console.log("PASS outbound schema: "+checks+" inserted columns exist in schema.sql; tone_id migration present");
