import {ratios,defaults,presets,box,objectSize} from "./model.mjs";
const $=id=>document.getElementById(id),frame=$("frame"),stage=$("stage"),image=$("image");
let applied={...defaults},history=[];
const preset=new URL(location.href).searchParams.get("study");
if(Object.hasOwn(presets,preset))applied={...presets[preset]};
function read(){return {ratio:$("ratio").value,cap:+$("cap").value,
  min:+$("min").value,max:$("max").value==="none"?Infinity:+$("max").value,fit:$("fit").value}}
function same(a,b){return Object.keys(defaults).every(k=>a[k]===b[k])}
function draft(){$("status").textContent=same(read(),applied)?"Applied settings":"Draft not applied"}
function set(s){
  for(const k of ["ratio","cap","min","max","fit"])$(k).value=s[k]===Infinity?"none":s[k];
  draft();
}
function measure(){
  const b=frame.getBoundingClientRect(),a=stage.getBoundingClientRect();
  const expected=box(a.width,applied),content=objectSize(b.width,b.height,applied.fit);
  const fmt=n=>n.toFixed(1);
  $("actual").textContent=fmt(b.width)+" × "+fmt(b.height)+" px";
  $("expected").textContent=fmt(expected.width)+" × "+fmt(expected.height)+" px";
  $("ideal").textContent=fmt(expected.ideal)+" px";
  $("object").textContent=fmt(content.width)+" × "+fmt(content.height)+" px";
  $("error").textContent=fmt(Math.max(Math.abs(b.width-expected.width),
    Math.abs(b.height-expected.height)))+" px";
}
function render(){
  frame.style.aspectRatio=ratios[applied.ratio].join(" / ");
  frame.style.maxWidth=applied.cap+"px";frame.style.minHeight=applied.min+"px";
  frame.style.maxHeight=applied.max===Infinity?"none":applied.max+"px";
  image.style.objectFit=applied.fit;
  $("applied").textContent=applied.ratio+" / "+applied.cap+"px / "+applied.fit;
  $("undo").disabled=!history.length;set(applied);measure();
}
for(const k of ["ratio","cap","min","max","fit"])$(k).addEventListener("input",draft);
$("apply").addEventListener("click",()=>{const s=read();if(!same(s,applied)){
  history.push({...applied});applied=s}render()});
$("undo").addEventListener("click",()=>{if(history.length)applied=history.pop();render()});
$("reset").addEventListener("click",()=>{history=[];applied={...defaults};render()});
render();const observer=new ResizeObserver(measure);observer.observe(stage);observer.observe(frame);
