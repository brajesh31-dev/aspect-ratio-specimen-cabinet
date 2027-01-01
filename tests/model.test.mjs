import assert from "node:assert/strict";
import test from "node:test";
import {box,objectSize,ratios} from "../site/model.mjs";
test("Bounded settings with independent width/height constraint and fit oracle",()=>{
  let n=0;
  for(let a=240;a<=1280;a+=5)for(const ratio of Object.keys(ratios))
    for(const cap of [320,480,640])for(const min of [0,120])
      for(const max of [240,320,Infinity])for(const fit of ["contain","cover"]){
        const [x,y]=ratio.split(":").map(Number),w=a<cap?a:cap,raw=w/(x/y);
        const h=raw<min?min:raw>max?max:raw;
        const b=box(a,{ratio,cap,min,max,fit});
        assert.ok(Math.abs(b.width-w)<1e-9&&Math.abs(b.height-h)<1e-9);
        const q=objectSize(w,h,fit);
        const wide=w/h>1.5;
        const expected=fit==="contain"?(wide?[h*1.5,h]:[w,w/1.5]):
          (wide?[w,w/1.5]:[h*1.5,h]);
        assert.ok(Math.abs(q.width-expected[0])<1e-9&&Math.abs(q.height-expected[1])<1e-9);
        n++;
      }
  assert.equal(n,30096);
});
test("Known clipping, width cap and invalid settings",()=>{
  assert.deepEqual(box(700,{ratio:"3:4",cap:480,min:0,max:320}),{width:480,height:320,ideal:640});
  assert.deepEqual(objectSize(300,300,"contain"),{width:300,height:200});
  assert.deepEqual(objectSize(300,300,"cover"),{width:450,height:300});
});
