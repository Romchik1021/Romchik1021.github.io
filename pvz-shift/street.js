// The street, storefront and counter use the same weather for the entire shift.
function weather(){return (g.shift-1)%4}
function skyMotion(x,y,w,h,clock,menu=false){
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip()
 const season=weather(),seed=Math.abs(x)
 if(season===1)r(x,y,w,h,'#274c7850')
 if(season===2)r(x,y,w,h,'#ff99432e')
 if(season===3)r(x,y,w,h,'#e1faff32')
 if(!season){
  for(let n=0;n<3;n++){
   const k=(clock*30+n*16+seed)%(w+170)-52
   let cx=x+k,cy=y+57+9*n+Math.sin(k*.03)*8,wing=4*Math.sin(clock*6+n)
   l('#233441a0',1.6,cx-6,cy-wing,cx,cy+2,cx+6,cy-wing)
  }
 }
 if(season===1){
  for(let j=0;j<w*.3;j++){
   let f=(j*.618033)%1,a=x+((w*3+13+j*44.81-clock*39)%(w+12)+(w+12))%(w+12),b=y+(j*87.33+clock*(260+f*145))%h
   l('#d8eff68c',.8+f,a,b,a-2,b+6+9*f)
  }
  if(!menu)for(let k=0;k<8;k++){
   let a=x+((k+4)*31.4)%w,b=y+((clock*(4+2*(k%3))+k*69)%h)
   e(a,b,1.5,3,'#cfffff76');l('#ffffff65',.8,a,b-5,a,b-14)
  }
 }else if(season===2||season===3){
  let snow=season===3
  for(let k=0;k<(snow?.28:.055)*w;k++){
   let a=x+(k*79.17+clock*(snow?10:29))%w+Math.cos(k+clock)*9,b=y+(clock*(23+k%5*7)+k*37.42)%h
   if(snow)e(a,b,1+k%3*.55,1+k%3*.55,'#fffdf3ce')
   else at(a,b,.72,()=>{e(0,0,6,3,k%2?'#ee994a':'#d96533');l('#82401b',.7,0,0,7,0)},k+clock)
  }
 }
 c.restore()
}
function roadside(x,y,w,h,night){
 const season=weather(),base=y+h
 for(let j=0;j<4;j++){
  const a=x+j*55,b=base-99+Math.sin(j*5)*17
  r(a,b,4,91,'#5e493a')
  let leaf=night?'#315361':['#519465','#476e5f','#c67732','#527574'][season]
  if(season==3){
   for(let j=0;j<4;j++){
    const hh=b-57+j*21,ww=13+5*j
    p(j%2?'#205452':'#346663','',a,hh,a+ww,hh+35,a+6,hh+30,a+1,hh+35,a-8,hh+30,a-ww,hh+34)
    p('#e9f4f1','',a,hh,a+ww*.77,hh+26,a+ww*.22,hh+19,a-2,hh+24,a-ww*.3,hh+18,a-ww*.72,hh+25)
   }
   continue
  }
  for(let k=0;k<4;k++){
   let bx=a+Math.sin(k*2)*16,by=b+Math.cos(k*2)*15
   e(bx,by,21,24,leaf)
   e(bx-4,by-9,15,12,'#ffec7c30')
  }
 }
 r(x,base-67,w,67,night?'#2b424d':'#788586')
 l('#fbde9e',2,x,base-40,x+w,base-40)
 const t=(time*55+230)%850-130
 at(t,base-56,.78,()=>{
  e(0,22,55,5,'#18292f66')
  r(-48,-24,67,39,'#e9c692',I,4)
  p(O,I,18,-16,34,-16,49,1,55,3,55,15,18,15)
  p(L,I,22,-12,32,-12,43,0,22,0)
  l(T,5,-36,-13,-5,-13,-14,-19)
  l(T,5,-6,-13,-14,-7)
  for(let x of [-30,34]){e(x,15,10,10,I);e(x,15,5,5,L)}
  if(night)addLight(55,7,24,'#ffda88a3')
 })
}
function facade(now){
 let tick=now*.001
 skyMotion(0,0,420,155,tick,true)
 for(let j=0;j<26;j++)r(4+16*j,156,10,2,'#90a397')
 for(let x of [36,384]){bolt(x,193);bolt(x,280)}
 for(let j=0;j<7;j++){
  let a=30+j*62
  addLight(a,370,76,'#ffc46040')
 }
 for(let j=0;j<3;j++){
  let a=30+124*j
  p('#fff4','',a,366,a+35,366,a,399)
  p('#ffffff23','',a+116,399,a+116,448,a+54,508,a+5,508)
 }
 if(weather()==3){
  for(let j=0;j<25;j++)e(j*18,153,16,4+j%4,'#e5f6fa')
 }
}
function clockFace(){
 const u=(g.done+Math.min(.95,g.elapsed/Math.max(1,g.budget)))/g.goal
 const hours=9+11*u
 at(53,155,1,()=>l(I,4,0,0,0,-13),hours*Math.PI/6)
 at(53,155,1,()=>l(I,2.4,0,0,0,-23),hours*2*Math.PI)
}
function brandVan(x,y,scale){
 at(x,y,scale,()=>{
  r(-17,-10,34,22,Y,I,3)
  l(I,2,0,-10,0,-1)
  l(W,3,-8,6,6,-6,6,1)
  l(W,3,6,-6,-2,-6)
 })
}
function lights(x,y,sz,phase){
 let bright=Math.sin(phase)*.5+.5
 addLight(x,y,sz,'#ffe39170');e(x,y,4+bright,5+bright,'#fff6b8')
}


