/* Renders the real shade pages with React SSR. No network, database or affiliate requests. */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const ts=require('typescript'),React=require('react'),{renderToStaticMarkup}=require('react-dom/server');
const root=path.resolve(__dirname,'..'),cache=new Map();
function resolve(spec,from){const base=spec.startsWith('@/')?path.join(root,spec.slice(2)):path.resolve(path.dirname(from),spec);for(const ext of ['','.ts','.tsx','.json'])if(fs.existsSync(base+ext)&&fs.statSync(base+ext).isFile())return base+ext;throw Error('Unresolved '+spec);}
function load(file){
 const abs=path.isAbsolute(file)?file:path.join(root,file);if(cache.has(abs))return cache.get(abs).exports;
 const mod={exports:{}};cache.set(abs,mod);
 const out=ts.transpileModule(fs.readFileSync(abs,'utf8'),{fileName:abs,compilerOptions:{jsx:ts.JsxEmit.ReactJSX,module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020,esModuleInterop:true}}).outputText;
 const req=spec=>{
  if(spec==='react'||spec==='react/jsx-runtime')return require(spec);
  if(spec==='next/link')return {__esModule:true,default:({children,prefetch,...props})=>React.createElement('a',props,children)};
  if(spec==='next/navigation')return {notFound(){throw Error('NOT_FOUND');},permanentRedirect(path){throw Error('PERMANENT_REDIRECT '+path);}};
  if(spec==='next/dynamic'||spec==='@/components/HomeClient')return {__esModule:true,default:()=>null};
  if(spec.endsWith('.css'))return {__esModule:true,default:new Proxy({},{get:(_,key)=>String(key)})};
  if(spec==='@/lib/analytics')return {track(){},getVisitorId:()=>'fixture'};
  if(spec.startsWith('.')||spec.startsWith('@/'))return load(resolve(spec,abs));
  throw Error('Unmocked import '+spec);
 };
 vm.runInNewContext('(function(require,module,exports){'+out+'\n})',{console,URL,URLSearchParams,process:{env:{}}},{filename:abs})(req,mod,mod.exports);
 return mod.exports;
}
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const {shadePages}=load('data/shadePages.ts'),lib=load('lib/shades.ts'),shop=load('lib/shopEligibility.ts');
const distance=load('lib/colorDiscovery.ts').swatchDistance,seasons=load('lib/seasonPages.ts');
const plain=value=>JSON.parse(JSON.stringify(value));
const same=(a,b,message)=>assert.deepEqual(plain(a),plain(b),message);

/** Visible body words, without the notice, headings and navigation. */
function bodyWords(html){
 const text=html.replace(/<(script|nav|h1|h2|h3)\b[\s\S]*?<\/\1>/g,' | ').replace(/<p data-notice[\s\S]*?<\/p>/g,' | ').replace(/<[^>]+>/g,' ').replace(/&[#\w]+;/g,"'");
 return text.toLowerCase().match(/[\p{L}\p{N}'’#]+/gu)||[];
}
const shingles=words=>new Set(words.slice(0,Math.max(0,words.length-7)).map((_,i)=>words.slice(i,i+8).join(' ')));
function sharedShare(a,b){let hit=0;for(const s of a)if(b.has(s))hit++;return hit/Math.min(a.size,b.size);}

let checks=0;async function test(name,fn){await fn();checks++;console.log('PASS shade pages: '+name);}
(async()=>{
 const route=load('app/shades/[slug]/page.tsx'),html=new Map();
 for(const page of shadePages)html.set(page.slug,renderToStaticMarkup(await route.default({params:Promise.resolve({slug:page.slug})})));

 await test('static pages with unique slugs and the right number of swatches; unknown slugs 404',async()=>{
  assert.equal(route.dynamicParams,false);assert.equal(route.generateStaticParams().length,shadePages.length);
  for(const p of shadePages){assert(p.type==='single'?p.shades.length===1:p.type==='versus'?p.shades.length===2:p.shades.length>=3,p.slug);assert.equal(new Set(p.shades).size,p.shades.length,p.slug);assert(/^[a-z0-9-]+$/.test(p.slug));}
  assert.equal(new Set(shadePages.map(p=>p.slug)).size,shadePages.length);
  await assert.rejects(route.default({params:Promise.resolve({slug:'nope'})}),/NOT_FOUND/);
 });
 await test('only measured swatches are shown or suggested; clear and estimated colours never',()=>{
  for(const page of shadePages)for(const id of [...page.shades,...page.alternatives.map(a=>a.id),page.buy.productId])assert(lib.isMeasuredShade(lib.measuredShade(id)),id);
  // Two oils carry the same recorded value; neither gets a page until its source is re-read.
  for(const page of shadePages)for(const id of page.shades)assert(!['elf-oil-08','elf-oil-10'].includes(id),page.slug);
  assert.throws(()=>lib.measuredShade('elf-oil-07'),/No measured swatch/);
  for(const group of ['blush','lip'])for(const p of lib.measuredShades(group))assert(['brand-digital','brand-photo'].includes(load('lib/shadeEvidence.ts').shadeEvidence(p)));
 });
 await test('cool/neutral/warm follows the documented rule and each written value matches it',()=>{
  assert.equal(lib.TEMPERATURE_BAND,9);
  for(const group of ['blush','lip']){
   const middle=lib.groupMiddleHue(group);
   for(const p of lib.measuredShades(group)){
    const tone=lib.swatchTone(p.colorHex),offset=tone.hue-middle,want=tone.chroma<lib.FAINT_CHROMA?'neutral':offset<=-9?'cool':offset>=9?'warm':'neutral';
    assert.equal(lib.shadeTemperature(p),want,p.id);
   }
  }
  for(const page of shadePages){same(Object.keys(page.temperatures).sort(),[...page.shades].sort(),page.slug);for(const id of page.shades)assert.equal(lib.shadeTemperature(lib.measuredShade(id)),page.temperatures[id],page.slug+' '+id);}
 });
 await test('alternatives are the Oklab-nearest and their written differences match the swatches',()=>{
  for(const page of shadePages){
   const nearest=lib.nearestAlternatives(page);
   assert(nearest.length>=2&&nearest.length<=3);
   same(nearest.map(p=>p.id).sort(),page.alternatives.map(a=>a.id).sort(),page.slug+' alternatives');
   for(const alt of page.alternatives){
    assert(page.shades.includes(alt.against),alt.id);
    same(lib.visibleTraits(lib.measuredShade(alt.id).colorHex,lib.measuredShade(alt.against).colorHex),alt.traits,page.slug+' '+alt.id);
   }
  }
 });
 await test('season links point to a real season with a near colour; season picks match its guide',()=>{
  for(const page of shadePages){
   const tone=seasons.seasonPageData(seasons.toneIdFromSlug(page.season.slug));
   assert.equal(tone.tone.name,page.season.name);
   const colors=[...tone.tone.colors.slice(0,8),...tone.detail.best.map(c=>c.hex)];
   assert(page.shades.some(id=>colors.some(hex=>distance(hex,lib.measuredShade(id).colorHex)<=6)),page.slug);
   if(page.type==='season'){
    const best=load('lib/categoryGuides.ts').categoryGuide(page.season.slug,lib.shadeGroup(lib.measuredShade(page.shades[0]))==='blush'?'blush':'lipstick').best;
    for(const id of page.shades)assert(best.some(c=>distance(c.hex,lib.measuredShade(id).colorHex)<=6),id);
   }
  }
 });
 await test('one buy button per page, Amazon first, honest labels and notice',()=>{
  for(const page of shadePages){
   const body=html.get(page.slug),links=body.match(/href="\/go\/[^"]+"/g)||[];
   assert.equal(links.length,1,page.slug);
   const product=lib.measuredShade(page.buy.productId),offer=shop.wishlistOffer(product);
   assert(page.shades.includes(product.id));assert.equal(links[0],`href="/go/${offer.id}"`);
   if(!shop.verifiedAmazonOffer(product)){
    // No reviewed Amazon offer on any shade of the page: a plain, non-affiliate store link.
    assert(page.shades.every(id=>!shop.verifiedAmazonOffer(lib.measuredShade(id))),page.slug+' prefers Amazon');
    assert.equal(offer.retailer,'official');assert(!body.includes('Amazon Associate')&&!body.includes('sponsored'),page.slug);
    assert(!/amazon/i.test(page.buy.label+page.buy.note),page.slug);continue;
   }
   assert.notEqual(offer.exactShade,true);
   assert(page.buy.label.startsWith('Choose ')&&page.buy.label.endsWith(' on Amazon'));
   if(page.type!=='season')assert(page.shades.filter(id=>shop.verifiedAmazonOffer(lib.measuredShade(id))).every(id=>page.buy.label.includes(lib.shadeName(lib.measuredShade(id)))),page.slug);
   assert(body.includes('As an Amazon Associate, Palevie earns from qualifying purchases.'));assert(body.includes('rel="nofollow sponsored'));
  }
 });
 await test('required links, sources, one H1 and no result or testing claims',()=>{
  for(const page of shadePages){
   const body=html.get(page.slug);
   assert.equal((body.match(/<h1/g)||[]).length,1);
   assert.equal((body.match(/href="\/quiz\?start=questions"/g)||[]).length,1);
   assert(body.includes(`href="/season/${page.season.slug}"`));
   assert.equal(page.related.length,2);for(const slug of page.related){assert.notEqual(slug,page.slug);assert(body.includes(`href="/shades/${slug}"`),slug);}
   for(const id of page.shades)assert(body.includes(lib.swatchSource(lib.measuredShade(id)).replace(/&/g,'&amp;')),'source link '+id);
   const method=page.method.join(' ');assert(page.method.length>=1&&page.method.every(t=>t.length>40),page.slug);
   assert(page.sharedLimits||/finish|texture/i.test(method)&&/skin|complexion|cheeks|face|lip/i.test(method)&&/screen|display|face/i.test(method),page.slug+' limits');
   assert.equal(body.includes('A flat swatch cannot show finish'),Boolean(page.sharedLimits));
   assert(!/we tested|we tried|is proven|guaranteed|your season is|\$\d|stars?\b|reviewers/i.test(body),page.slug);
  }
 });
 await test('pages do not share template wording (at most 20% of 8-word sequences)',()=>{
  const rows=shadePages.map(p=>[p.slug,shingles(bodyWords(html.get(p.slug)))]);
  let worst=0;
  for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
   assert(rows[i][1].size>100,'enough text to compare');
   const share=sharedShare(rows[i][1],rows[j][1]);worst=Math.max(worst,share);
   assert(share<=0.2,`${rows[i][0]} and ${rows[j][0]} share ${(share*100).toFixed(1)}%`);
  }
  const copy=shingles(bodyWords(html.get(shadePages[0].slug)));assert.equal(sharedShare(copy,copy),1,'detector catches a duplicate');
  console.log('  highest shared fraction: '+(worst*100).toFixed(1)+'%');
 });
 await test('metadata, JSON-LD, sitemap, index and inbound links',async()=>{
  const index=renderToStaticMarkup(load('app/shades/page.tsx').default()),urls=load('app/sitemap.ts').default().map(e=>e.url);
  const titles=new Set(),descriptions=new Set();
  assert(urls.includes('https://palevie.com/shades'));
  for(const page of shadePages){
   const meta=await route.generateMetadata({params:Promise.resolve({slug:page.slug})});
   assert.equal(meta.alternates.canonical,'/shades/'+page.slug);titles.add(meta.title);descriptions.add(meta.description);
   const schema=JSON.parse(html.get(page.slug).match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
   same(schema['@graph'].map(x=>x['@type']),['Article','BreadcrumbList']);
   assert(!/Review|Rating|Offer/.test(JSON.stringify(schema).replace(/description":"[^"]*"/g,'')));
   assert(urls.includes('https://palevie.com/shades/'+page.slug));assert(index.includes(`href="/shades/${page.slug}"`));
  }
  assert.equal(titles.size,shadePages.length);assert.equal(descriptions.size,shadePages.length);
  const Links=load('components/ShadeLinks.tsx').default,all=renderToStaticMarkup(React.createElement(Links,{}));
  for(const page of shadePages){assert(all.includes(`href="/shades/${page.slug}"`));assert(renderToStaticMarkup(React.createElement(Links,{season:page.season.slug})).includes(page.slug));}
  for(const slug of seasons.seasonSlugs)if(!shadePages.some(p=>p.season.slug===slug))assert.equal(renderToStaticMarkup(React.createElement(Links,{season:slug})),'');
  for(const file of ['app/guides/page.tsx','app/season/[slug]/page.tsx','app/season/[slug]/[category]/page.tsx'])assert(read(file).includes('<ShadeLinks'),file);
 });
 await test('clicks carry utm_content and the page slug; visits to /shades are counted',()=>{
  assert(read('lib/attribution.ts').includes('q.set("utm_content",a.content)'));
  assert(read('app/go/[offerId]/route.ts').includes('"utm_content"'));
  const button=read('components/ShadeBuyButton.tsx');
  for(const part of ['outboundClickEvents(retailer)','surface: "shade_page"','page,','trackedOfferHref('])assert(button.includes(part),part);
  const visits=load('lib/server/serverVisitAnalytics.ts'),headers=new Headers({'user-agent':'Mozilla/5.0 Chrome/135','sec-fetch-mode':'navigate','sec-fetch-dest':'document'});
  for(const p of ['/shades','/shades/'+shadePages[0].slug])assert(visits.isDocumentVisit('GET',p,headers),p);
  assert(!visits.isDocumentVisit('GET','/shadesx',headers));
  assert(read('proxy.ts').includes('"/shades/:path*"'));
 });

 await test('home submits an ordinary GET to the finder and links five existing shades',async()=>{
  const home=renderToStaticMarkup(load('app/page.tsx').default());
  const form=home.match(/<form[^>]+role="search"[^>]*>[\s\S]*?<\/form>/)[0];
  assert.match(form,/action="\/shades\/match"/);
  assert.match(form,/method="get"/i);
  assert.match(form,/<input[^>]+name="q"/);
  const links=[...home.match(/<ul[^>]*home-shade-chips[^>]*>[\s\S]*?<\/ul>/)[0].matchAll(/href="\/shades\/([^"]+)"/g)].map(match=>match[1]);
  assert.equal(new Set(links).size,5);
  for(const slug of links)assert(html.has(slug),slug);
  const finder=load('app/shades/match/page.tsx');
  const search=async q=>renderToStaticMarkup(await finder.default({searchParams:Promise.resolve({q})}));
  const hit=await search('Rare Beauty Happy');
  assert.match(hit,/value="Rare Beauty Happy"/);
  assert.match(hit,/href="\/shades\/match\?shade=rare-pinch-04"/);
  assert.doesNotMatch(hit,/We don.*have this shade yet/);
  const miss=await search('Rare Beauty Unknown');
  assert.match(miss,/We don.*have this shade yet/);
  assert.match(miss,/brand=Rare/);
 });
 await test('search analytics normalizes a query and drops emails and numbers',()=>{
  const {shadeSearchEvent}=load('lib/shadeSearch.ts');
  same(shadeSearchEvent('  Rare Beauty HAPPY ',2),{q:'rare beauty happy',results:2});
  assert.equal(shadeSearchEvent('A'.repeat(70),0).q.length,60);
  for(const q of ['name@example.test','123456','123-45-6','١٢٣٤٥٦','word '.repeat(15)+'name@example.test'])assert.equal(shadeSearchEvent(q,1),null);
  assert.equal(shadeSearchEvent('Rare Beauty',-1),null);
 });
 await test('pricing permanently redirects to the home page and is absent from the sitemap',()=>{
  assert.throws(()=>load('app/pricing/page.tsx').default(),/^Error: PERMANENT_REDIRECT \/$/);
  assert(!load('app/sitemap.ts').default().some(entry=>entry.url.endsWith('/pricing')));
 });

 await test('shade finder renders valid links and ranks only close swatches of the selected product type',async()=>{
  const finder=load('app/shades/match/page.tsx');
  const {matchCatalog,closestShadeMatches,nearestShadeMatches,shadeMatchType,MAX_SHADE_MATCH_DISTANCE}=lib;
  const {allOffers}=load('data/products.ts');
  const render=async shade=>renderToStaticMarkup(await finder.default({searchParams:Promise.resolve({shade})}));
  const defaultPage=await render();
  const ids=new Set(matchCatalog.map(shade=>shade.id));
  assert.equal(ids.size,matchCatalog.length);
  assert(matchCatalog.length>=158,'at least 100 new verified shades added beyond original 58');
  assert.notEqual(lib.measuredShade('elf-oil-08').colorHex,lib.measuredShade('elf-oil-10').colorHex,'Money Mauve and Hot as Fudge must differ after re-read');
  same([...defaultPage.matchAll(/href="\/shades\/match\?shade=([^"]+)"/g)].map(m=>m[1]).sort(),[...ids].sort());
  assert.equal(finder.metadata.alternates.canonical,'/shades/match');
  assert.equal(load('app/sitemap.ts').default().filter(entry=>entry.url==='https://palevie.com/shades/match').length,1);
  assert(renderToStaticMarkup(load('app/shades/page.tsx').default()).includes('href="/shades/match"'));
  for(const page of shadePages){
   assert(ids.has(page.shades[0]),page.slug);
   assert(html.get(page.slug).includes(`href="/shades/match?shade=${page.shades[0]}"`),page.slug);
  }
  let empty=0,matched=0;
  for(const shade of matchCatalog){
   assert(lib.isMeasuredShade(shade),shade.id);
   const ranked=closestShadeMatches(shade);
   const nearest=ranked.length===0?nearestShadeMatches(shade,3):[];
   const displayed=ranked.length?ranked:nearest;
   assert(ranked.length<=5);
   let previousBrandRank=0,previousDistance=0;
   for(const match of ranked){
    const gap=distance(match.colorHex,shade.colorHex),brandRank=Number(match.brand===shade.brand);
    assert(match.id!==shade.id&&shadeMatchType(match)===shadeMatchType(shade),match.id);
    assert(gap<=MAX_SHADE_MATCH_DISTANCE,match.id);
    assert(brandRank>previousBrandRank||(brandRank===previousBrandRank&&gap>=previousDistance),match.id);
    previousBrandRank=brandRank;previousDistance=gap;
   }
   let prevNearest=0;
   for(const match of nearest){
    const gap=distance(match.colorHex,shade.colorHex);
    assert(match.id!==shade.id&&shadeMatchType(match)===shadeMatchType(shade),match.id);
    assert(gap>MAX_SHADE_MATCH_DISTANCE,match.id);
    assert(gap>=prevNearest,match.id);
    prevNearest=gap;
   }
   const body=await render(shade.id);
   const visibleText=body.replace(/<script\b[\s\S]*?<\/script>/g,' ').replace(/<[^>]+>/g,' ');
   assert(!/\b(same|dupe)\b/i.test(visibleText),'forbidden wording on '+shade.id);
   assert.equal(body.includes('No close match in our list yet'),ranked.length===0,shade.id);
   assert.equal(body.includes('Closest shades'),ranked.length>0,shade.id);
   assert.equal(body.includes('Nearest in our list, but you can see the difference'),ranked.length===0,shade.id);
   ranked.length?matched++:empty++;
   const buyLinks=[...body.matchAll(/href="\/go\/([^"]+)"/g)].map(m=>m[1]);
   same(buyLinks,displayed.map(match=>shop.wishlistOffer(match).id),shade.id);
   for(const id of buyLinks)assert(allOffers.some(offer=>offer.id===id),id);
   for(const link of body.matchAll(/href="\/shades\/([a-z0-9-]+)"/g))assert(html.has(link[1]),link[1]);
   assert.equal(body.includes('As an Amazon Associate'),displayed.some(match=>shop.wishlistOffer(match).retailer==='amazon'),shade.id);
  }
  assert(matched>0&&empty>0,'exercise both result states');
  assert((await render('unavailable')).includes('That shade is unavailable.'));
  console.log(`  finder: ${matched} shades with matches, ${empty} without (total ${matchCatalog.length})`);
 });
 console.log('SHADE_PAGES_PASS groups='+checks+' pages='+shadePages.length);
})().catch(error=>{console.error('SHADE_PAGES_FAILED',error);process.exitCode=1;});
