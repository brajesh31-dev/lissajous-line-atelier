export const samples=240;
export const presets={
  orbit:{a:1,b:1,phase:90,ay:100},
  weave:{a:2,b:3,phase:0,ay:100},
  crossing:{a:3,b:4,phase:45,ay:75},
  braid:{a:4,b:3,phase:135,ay:50}
};
export function point(index,{a,b,phase,ay}){
  const t=2*Math.PI*index/samples;
  return [240+150*Math.sin(a*t+phase*Math.PI/180),150+ay*Math.sin(b*t)];
}
export function trace(s){
  if(![1,2,3,4].includes(s.a)||![1,2,3,4].includes(s.b)||
    ![0,45,90,135].includes(s.phase)||![50,75,100].includes(s.ay))return null;
  const points=Array.from({length:samples+1},(_,i)=>point(i,s));
  return {points,closure:Math.hypot(points[0][0]-points.at(-1)[0],points[0][1]-points.at(-1)[1])};
}
