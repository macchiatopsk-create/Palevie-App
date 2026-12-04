/* Static: every column the /go/ routes insert into outbound_clicks must exist in supabase/schema.sql and a migration. */
const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path");
const root=path.resolve(__dirname,"..");
const source=file=>fs.readFileSync(path.join(root,file),"utf8");
const schema=source("supabase/schema.sql");
const m=schema.match(/create table if not exists public\.outbound_clicks\s*\(([\s\S]*?)\n\);/);
assert(m,"outbound_clicks table not found in schema.sql");
const cols=new Set(m[1].split("\n").map(l=>l.trim().match(/^([a-z_]+)\s/)).filter(Boolean).map(x=>x[1]));
const migration=source("supabase/migrations/20261204000000_add_outbound_click_tone_id.sql");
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
assert(/alter table public\.outbound_clicks\s+add column if not exists tone_id\s+text\s*;/i.test(migration),"no migration adds nullable outbound_clicks.tone_id text");
const toneIndex = /^\s*create index if not exists outbound_clicks_tone_idx\s+on public\.outbound_clicks\s*\(\s*tone_id\s*,\s*product_id\s*\)\s*;/im;
assert.match(schema, toneIndex, "schema.sql must index outbound clicks by tone_id, product_id");
assert.match(migration, toneIndex, "tone_id migration must index outbound clicks by tone_id, product_id");
console.log("PASS outbound schema: "+checks+" inserted columns, nullable tone_id migration and (tone_id, product_id) index");
