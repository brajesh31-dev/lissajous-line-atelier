const assert=require("node:assert/strict");
const fs=require("node:fs"),path=require("node:path"),http=require("node:http");
const {chromium}=require("playwright");
const root=path.resolve(__dirname,"../site"),prefix="/lissajous-line-atelier/";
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
  const page=await ctx.newPage(),errors=[],outside=[];
  page.on("pageerror",e=>errors.push(e.message));
  await page.route("**/*",route=>{
    const req=route.request();
    if(req.url().startsWith(url)&&req.method()==="GET")return route.continue();
    outside.push(req.url());return route.abort();
  });
  const l=id=>page.locator("#"+id),eq=async(id,v)=>assert.equal(await l(id).textContent(),v);
  async function fit(){assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)}
  for(const route of ["","work.html","method.html","studio.html","privacy.html"]){
    assert.equal((await page.goto(url+route)).status(),200);await fit();
    for(const image of await page.locator("main img").all()){
      await image.evaluate(e=>e.decode());assert.ok(await image.evaluate(e=>e.naturalWidth>0));
    }
  }
  async function verify(a,b,phase,ay,index){
    const state=a+":"+b+" · "+phase+"° · "+ay;
    await page.waitForFunction(v=>document.getElementById("state")?.textContent===v,state);
    await eq("count","241 points / 240 intervals");await eq("closure","0.00000000 graphic units");
    await l("curve").waitFor({state:"attached"});
    const points=await l("curve").evaluate(e=>Array.from(e.points,p=>[p.x,p.y]));
    const near=(x,y)=>assert.ok(Math.abs(x-y)<0.0001);
    assert.equal(points.length,241);
    const expected=i=>{
      const t=2*Math.PI*i/240,phi=phase*Math.PI/180;
      return [240+150*(Math.sin(a*t)*Math.cos(phi)+Math.cos(a*t)*Math.sin(phi)),
        150+ay*Math.sin(b*t)];
    };
    for(const [i,p] of points.entries()){const q=expected(i);near(p[0],q[0]);near(p[1],q[1])}
    const q=expected(index);
    near(Number(await l("marker").getAttribute("cx")),q[0]);
    near(Number(await l("marker").getAttribute("cy")),q[1]);
    const box=await l("curve").boundingBox();assert.ok(box.width>0&&box.height>0);
    await fit();
  }
  await page.goto(url+"bench.html");await verify(2,3,0,100,0);
  await l("probe").focus();await page.keyboard.press("End");await verify(2,3,0,100,240);
  await page.keyboard.press("Home");
  for(let i=0;i<60;i++)await page.keyboard.press("ArrowRight");
  await verify(2,3,0,100,60);
  await l("a").focus();await page.keyboard.press("End");
  await eq("status","Draft not applied");await eq("state","2:3 · 0° · 100");
  if(width<=390)await l("apply").tap();else await l("apply").click();
  await verify(4,3,0,100,60);
  await l("b").selectOption("2");await l("phase").selectOption("45");await l("ay").selectOption("50");
  await l("apply").click();await verify(4,2,45,50,60);
  await l("undo").click();await verify(4,3,0,100,60);
  await l("reset").click();await verify(2,3,0,100,0);
  await page.goto(url+"work.html");await page.locator('a[href="bench.html?study=orbit"]').click();
  await page.waitForURL(url+"bench.html?study=orbit");await verify(1,1,90,100,0);
  assert.equal((await page.goto(url+"missing")).status(),404);await fit();
  assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);await ctx.close();
}
(async()=>{
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,headless:true,
    args:["--no-sandbox"]});
  try{const url="http://127.0.0.1:"+server.address().port+prefix;
    for(const width of [320,390,768,1280])for(const motion of ["reduce","no-preference"])
      await journey(browser,url,width,motion);
    console.log("Eight silent parametric line journeys passed");
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
