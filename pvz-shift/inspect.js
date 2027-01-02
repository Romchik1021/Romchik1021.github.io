// Hold to inspect a product without taking it. This never changes the order.
function inspectSource(d){
 if(g.event=='bugs'||g.delivery||g.event=='pc')return
 if(pos>=5&&pos<=7)return findOnShelf(d.x,d.y)?.i
 if(d.bit)return d.bit.i
 if(pos&&d.y>59&&d.y<123)return g.order[Math.floor((d.x-18)/51)]?.i
 if(!pos&&d.y>440&&d.y<540){
  const step=Math.min(76,335/g.order.length)
  return g.order[Math.floor((d.x-210)/step+g.order.length*.5)]?.i
 }
}
function inspect(now){
 if(!drag||mode||anim||peek||drag.moved||drag.sku==null)return
 const dt=now-drag.start
 if(dt<325)return
 if(!drag.inspecting){drag.inspecting=true;buzz(8)}
 const i=drag.sku,x=clamp(drag.x,116,304),y=drag.y<378?drag.y+144:drag.y-148
 const k=ease((dt-325)/115)
 c.save();c.globalAlpha=k
 at(x,y,.88+.12*k,()=>{
  r(-105,-83,210,177,'#0e242e66','',17)
  r(-105,-89,210,177,W,I,17,2)
  r(-96,-80,192,109,grad(-80,109,'#e1f1e8','#b9d7c8'),'',12)
  e(0,17,41,6,'#162e371b')
  icon(i,0,-28,1.68)
  t(names[i],0,48,17,I,'center',187)
  t(zone(i),0,69,13,T)
 })
 c.restore()
}
function holdTip(){
 if(mode||anim||peek||!drag||drag.moved||drag.inspecting||drag.sku==null)return
 let n=clamp((performance.now()-drag.start)/325,0,1)
 if(n>.4){c.beginPath();c.arc(drag.x,drag.y,30,-Math.PI/2,Math.PI*2*n-Math.PI/2);shape('',Y,3)}
}
function drawIcons(){
 // Freshly delivered cardboard boxes cast a short shadow.
 if(!g.delivery)return
 const n=ease((time-arrival)/.45)
 at(210,486-15*(1-n),.84+.16*n,()=>{
  e(0,26,54,6,'#42290022');parcel(-41,-35,82,62)
 },(1-n)*.12)
}



