import {test} from "node:test";
import assert from "node:assert/strict";
import {trace,point,presets,samples} from "../site/model.mjs";
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8);
function advance([c,s],step){return [c*Math.cos(step)-s*Math.sin(step),
  s*Math.cos(step)+c*Math.sin(step)]}
test("all 192 settings, independent rotation recurrence",()=>{
  let states=0,points=0;
  for(const a of [1,2,3,4])for(const b of [1,2,3,4])
    for(const phase of [0,45,90,135])for(const ay of [50,75,100]){
      const settings={a,b,phase,ay},r=trace(settings);states++;
      let x=[Math.cos(phase*Math.PI/180),Math.sin(phase*Math.PI/180)],y=[1,0];
      assert.equal(r.points.length,241);
      for(const [i,p] of r.points.entries()){
        near(p[0],240+150*x[1]);near(p[1],150+ay*y[1]);
        assert.deepEqual(point(i,settings),p);points++;
        assert.ok(p[0]>=90-1e-9&&p[0]<=390+1e-9&&p[1]>=50-1e-9&&p[1]<=250+1e-9);
        x=advance(x,2*Math.PI*a/samples);y=advance(y,2*Math.PI*b/samples);
      }
      near(r.closure,0);
    }
  assert.equal(states,192);assert.equal(points,46272);
});
test("preset and invalid bounds",()=>{
  assert.deepEqual(point(0,presets.weave),[240,150]);
  assert.deepEqual(point(0,presets.orbit),[390,150]);
  near(point(60,presets.weave)[0],240);near(point(60,presets.weave)[1],50);
  assert.equal(trace({...presets.weave,a:0}),null);
  assert.equal(trace({...presets.weave,phase:Infinity}),null);
  assert.equal(trace({...presets.weave,ay:101}),null);
});
