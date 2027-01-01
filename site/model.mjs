export const ratios={"1:1":[1,1],"4:3":[4,3],"16:9":[16,9],"3:4":[3,4]};
export const defaults={ratio:"4:3",cap:480,min:0,max:320,fit:"contain"};
export const presets={square:{...defaults,ratio:"1:1"},landscape:{...defaults},
  panoramic:{...defaults,ratio:"16:9",cap:640,fit:"cover"},
  portrait:{...defaults,ratio:"3:4",min:120,fit:"cover"}};
export function box(available,s){
  if(!Number.isFinite(available)||available<=0||!Object.hasOwn(ratios,s.ratio)||
    ![320,480,640].includes(s.cap)||![0,120].includes(s.min)||
    ![240,320,Infinity].includes(s.max))throw new RangeError("Bounded settings");
  const [a,b]=ratios[s.ratio],width=Math.min(available,s.cap),ideal=width*b/a;
  return {width,height:Math.max(s.min,Math.min(s.max,ideal)),ideal};
}
export function objectSize(w,h,fit){
  if(w<=0||h<=0||!["contain","cover"].includes(fit))throw new RangeError("Fit bounds");
  const scale=(fit==="contain"?Math.min:Math.max)(w/600,h/400);
  return {width:600*scale,height:400*scale};
}
