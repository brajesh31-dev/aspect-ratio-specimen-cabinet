const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/aspect-ratio-specimen-cabinet/";
const known=new Set(fs.readdirSync(root,{recursive:true}).filter(p=>fs.statSync(path.join(root,p)).isFile()));
const mime={".html":"text/html",".mjs":"text/javascript",".css":"text/css",".svg":"image/svg+xml"};
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,"http://localhost");
  let file=u.pathname===prefix?"index.html":u.pathname.startsWith(prefix)?
    u.pathname.slice(prefix.length):"";
  const ok=known.has(file);if(!ok)file="404.html";
  res.writeHead(ok?200:404,{"Content-Type":mime[path.extname(file)]||"text/plain"});
  res.end(fs.readFileSync(path.join(root,file)));
});
async function journey(browser,url,width,motion){
  const ctx=await browser.newContext({viewport:{width,height:850},
    hasTouch:width<=390,reducedMotion:motion});
  const page=await ctx.newPage(),errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  const l=id=>page.locator("#"+id),text=async(id,v)=>assert.equal(await l(id).textContent(),String(v));
  async function fit(){
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  }
  for(const route of ["","work.html","method.html","studio.html","privacy.html"]){
    assert.equal((await page.goto(url+route)).status(),200);
    await fit();
    for(const img of await page.locator("main img").all()){
      await img.waitFor({state:"visible"});assert.ok(await img.evaluate(e=>e.complete&&e.naturalWidth>0));
    }
  }
  assert.equal((await page.goto(url+"bench.html")).status(),200);
  async function geometry(ratio,cap,min,max,fitMode){
    const g=await l("stage").evaluate(e=>{
      const f=document.getElementById("frame"),img=document.getElementById("image");
      const r=f.getBoundingClientRect(),i=img.getBoundingClientRect(),s=getComputedStyle(f);
      return {available:e.getBoundingClientRect().width,w:r.width,h:r.height,
        iw:i.width,ih:i.height,ratio:s.aspectRatio,min:s.minHeight,max:s.maxHeight,
        cap:s.maxWidth,fit:getComputedStyle(img).objectFit,
        natural:[img.naturalWidth,img.naturalHeight]};
    });
    const [a,b]=ratio.split(":").map(Number),w=Math.min(g.available,cap),raw=w*b/a;
    const h=Math.max(min,Math.min(max,raw));
    const near=(x,y)=>assert.ok(Math.abs(x-y)<1.1,JSON.stringify({x,y,g}));
    near(g.w,w);near(g.h,h);near(g.iw,g.w);near(g.ih,g.h);
    assert.equal(g.ratio,a+" / "+b);assert.equal(g.cap,cap+"px");
    assert.equal(g.min,min+"px");assert.equal(g.max,max===Infinity?"none":max+"px");
    assert.equal(g.fit,fitMode);assert.deepEqual(g.natural,[600,400]);
    const scale=(fitMode==="contain"?Math.min:Math.max)(g.w/600,g.h/400);
    await text("actual",g.w.toFixed(1)+" × "+g.h.toFixed(1)+" px");
    await text("expected",w.toFixed(1)+" × "+h.toFixed(1)+" px");
    await text("object",(600*scale).toFixed(1)+" × "+(400*scale).toFixed(1)+" px");
    return g;
  }
  await l("image").evaluate(e=>e.decode());
  await geometry("4:3",480,0,320,"contain");
  await l("ratio").focus();await page.keyboard.press("End");
  await l("fit").selectOption("cover");await text("status","Draft not applied");
  await geometry("4:3",480,0,320,"contain");
  if(width<=390)await l("apply").tap();else await l("apply").click();
  await geometry("3:4",480,0,320,"cover");
  await l("max").selectOption("none");await l("cap").selectOption("320");
  await l("apply").click();await geometry("3:4",320,0,Infinity,"cover");
  await l("ratio").selectOption("16:9");await l("min").selectOption("120");
  await l("max").selectOption("240");await l("apply").click();
  const before=await geometry("16:9",320,120,240,"cover");
  const newWidth=width<768?width+45:width-80;
  await page.setViewportSize({width:newWidth,height:850});
  await page.waitForFunction(old=>{
    const stage=document.getElementById("stage"),f=document.getElementById("frame");
    const b=f.getBoundingClientRect();
    return Math.abs(stage.getBoundingClientRect().width-old)>5&&
      document.getElementById("actual").textContent===b.width.toFixed(1)+" × "+b.height.toFixed(1)+" px";
  },before.available);
  await geometry("16:9",320,120,240,"cover");
  await page.setViewportSize({width,height:850});
  await l("undo").click();await geometry("3:4",320,0,Infinity,"cover");
  await l("reset").click();await geometry("4:3",480,0,320,"contain");await fit();
  await page.goto(url+"work.html");await page.locator('a[href="bench.html?study=panoramic"]').click();
  await l("image").evaluate(e=>e.decode());await geometry("16:9",640,0,320,"cover");await fit();
  assert.equal((await page.goto(url+"missing")).status(),404);await fit();assert.deepEqual(errors,[]);
  await ctx.close();
}
(async()=>{
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,
    args:["--no-sandbox"]});
  try{const url="http://127.0.0.1:"+server.address().port+prefix;
    for(const width of [320,390,768,1280])for(const motion of ["reduce","no-preference"])
      await journey(browser,url,width,motion);
    console.log("Eight native aspect-ratio journeys passed");
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
