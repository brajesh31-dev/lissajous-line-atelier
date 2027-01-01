import {trace,point,presets,samples} from "./model.mjs";
const $=id=>document.getElementById(id),initial=presets.weave;
let applied={...initial},history=[];
function showProbe(){
  const i=Number($("probe").value),[x,y]=point(i,applied);
  $("marker").setAttribute("cx",x);$("marker").setAttribute("cy",y);
  $("probeReceipt").textContent=i+" / "+samples+" · ("+x.toFixed(2)+", "+y.toFixed(2)+")";
}
function render(){
  const r=trace(applied);
  $("curve").setAttribute("points",r.points.map(p=>p.join(",")).join(" "));
  $("state").textContent=applied.a+":"+applied.b+" · "+applied.phase+"° · "+applied.ay;
  $("count").textContent=r.points.length+" points / "+samples+" intervals";
  $("closure").textContent=r.closure.toFixed(8)+" graphic units";
  $("undo").disabled=!history.length;showProbe();
}
function sync(){
  for(const k of ["a","b","phase","ay"])$(k).value=applied[k];
  $("status").textContent="Applied settings";render();
}
for(const k of ["a","b","phase","ay"])$(k).addEventListener("input",()=>{
  $("status").textContent="Draft not applied";
});
$("apply").addEventListener("click",()=>{
  const next=Object.fromEntries(["a","b","phase","ay"].map(k=>[k,Number($(k).value)]));
  if(!trace(next))return;
  if(JSON.stringify(next)!==JSON.stringify(applied)){history.push(applied);
    if(history.length>20)history.shift();applied=next}
  sync();
});
$("probe").addEventListener("input",showProbe);
$("undo").addEventListener("click",()=>{if(history.length){applied=history.pop();sync()}});
$("reset").addEventListener("click",()=>{
  history=[];applied={...initial};$("probe").value="0";sync();
});
const study=new URLSearchParams(location.search).get("study");
if(Object.hasOwn(presets,study))applied={...presets[study]};
sync();
