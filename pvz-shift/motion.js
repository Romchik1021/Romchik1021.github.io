// Drawer simulation is independent of the display refresh rate.
let accumulator=0,settle=0,recoil=null,impact=[],panelAt=-1,lastPanel=''
const step=1/120
const fixed=(a)=>drag?.moved&&drag.bit===a
function awaken(){settle=1.5}
function mix(){
 if(drag?.bit)return
 shuffle(g.bits)
 for(const a of g.bits){
  a.vx=rand(1150)-575;a.vy=rand(1260)-630;a.spin=rand(24)-12
 }
 awakeDrawer(0);fx('rustle')
}
function awakeDrawer(push){
 awaken()
 for(const a of g.bits){
  if(push){a.vy=push*(.9+.04*(a.i%6));a.vx=0;a.spin=(a.i%7-3)*.35}
  a.spin??=0
 }
}
function confine(a){
 const split=g.up[0]&&a.i%2,low=split?245:59,high=g.up[0]&&!split?175:361
 if(a.x<low||a.x>high){
  a.x=clamp(a.x,low,high)
  if(!fixed(a)){a.spin-=a.vy*.005;a.vx*=-.33}
 }
 if(a.y<226||a.y>655){
  a.y=clamp(a.y,226,655)
  if(!fixed(a)){a.spin+=a.vx*.006;a.vy*=-.31}
 }
}
function integrate(bits,h){
 for(let a of bits){
  if(fixed(a)){
   let oldX=a.x,oldY=a.y
   a.x=drag.x+drag.gripX;a.y=drag.y+drag.gripY;confine(a)
   a.vx=clamp((a.x-oldX)/h,-480,480);a.vy=clamp((a.y-oldY)/h,-480,480)
   a.spin=(a.vx*drag.gripY-a.vy*drag.gripX)*.0004
  }else{
   a.x+=a.vx*h;a.y+=a.vy*h
   let dragFactor=Math.exp(-(4.9+.2*(a.i%4))*h)
   a.vx*=dragFactor;a.vy*=dragFactor
  }
  a.a+=a.spin*h;a.spin*=Math.exp(-5.4*h)
  confine(a)
 }
 for(let j=0;j<bits.length;j++){
  const a=bits[j]
  for(let k=j+1;k<bits.length;k++){
   let b=bits[k],dx=b.x-a.x,dy=b.y-a.y,d2=dx*dx+dy*dy
   if(d2>4356)continue
   if(d2<.001){dx=.1;dy=0;d2=.01}
   let distance=Math.sqrt(d2),nx=dx/distance,ny=dy/distance
   let ra=17.6*bitSize(a.i),rb=17.6*bitSize(b.i)
   let overlap=ra+rb+1.1*g.up[0]-distance
   if(overlap<=0)continue
   let ma=fixed(a)?0:1/(1+.18*(a.i%5)),mb=fixed(b)?0:1/(1+.18*(b.i%5))
   let correction=.65*overlap/(ma+mb)
   a.x-=nx*ma*correction;a.y-=ny*ma*correction;b.x+=nx*mb*correction;b.y+=ny*mb*correction
   const vx=b.vx-a.vx,vy=b.vy-a.vy,vn=vx*nx+vy*ny
   if(vn>=0)continue
   let impulse=-1.24*vn/(ma+mb),friction=clamp((vy*nx-vx*ny)*.09,-impulse*.24,impulse*.24)
   let ix=impulse*nx+friction*ny,iy=impulse*ny-friction*nx
   a.vx-=ix*ma;a.vy-=iy*ma;b.vx+=ix*mb;b.vy+=iy*mb
   a.spin+=friction*ma/ra;b.spin+=friction*mb/rb
  }
 }
 for(const a of bits)confine(a)
}
function physics(dt){
 if(drag?.bit&&drag.moved)awaken()
 if(settle<=0)return
 accumulator+=Math.min(.083,dt)
 while(accumulator>=step){integrate(g.bits,step);accumulator-=step}
 settle-=dt
 if(settle<=0)for(let a of g.bits){a.vx=0;a.vy=0;a.spin=0}
}
function toss(d,x,y){
 let a=d.bit
 a.x=x+d.gripX;a.y=y+d.gripY
 let scale=Math.exp(-Math.max(0,performance.now()-d.sampleTime-20)/45)
 a.vx=clamp(d.dx*scale,-440,440);a.vy=clamp(d.dy*scale,-440,440)
 a.spin=clamp((a.vx*d.gripY-a.vy*d.gripX)*.0006,-6,6)
 confine(a);awaken()
}
function weightStep(d,dt){
 let resistance=d.pack.kg/(1+g.up[1]*.6)
 d.distance=49+resistance*1.12
 const target=clamp(d.y-d.y0,0,d.distance+52)
 d.pull+=(target-d.pull)*(1-Math.exp(-dt/(.042+resistance*.0026)))
 if(d.pull>=d.distance&&!d.lock){d.lock=true;beep(540);buzz(16)}
 if(d.lock&&target<d.distance*.65)d.lock=false
}
function bounce(d){
 recoil={pack:d.pack,x:(d.x-d.x0)*.24,y:d.pull,start:time}
}
function liftedPack(a,dx,dy){
 const x=25+74*a.x,y=207+74*a.y,w=74*a.w,h=74*a.h
 r(x+4,y+3,w-8,h-7,'#162c30','',6)
 c.save();c.shadowColor='#081619ae';c.shadowBlur=15;c.shadowOffsetY=9
 at(x+w/2+dx,y+h/2+dy,1.015,()=>{drawPack(a,-w/2,-h/2,w,h)},clamp(dx*.002,-.09,.09))
 c.restore()
}
function spring(){
 if(!recoil)return
 let u=(time-recoil.start)/.26
 if(u>=1){recoil=null;return}
 let k=Math.cos(u*6)*(1-u)**3
 liftedPack(recoil.pack,recoil.x*k,recoil.y*k)
}
function resetMotion(){
 drag=peek=anim=recoil=shakeError=null;queue.length=0;accumulator=0;cache=null
}
function buzz(ms){if(options.haptic!==false)navigator.vibrate?.(ms)}
function fx(kind){
 if(!audio||!sound)return
 if(kind=='pick'){beep(760,.067);return}
 const [dur,cutoff,vol]=kind=='rustle'?[.15,1900,.055]:kind=='thunk'?[.085,290,.14]:[.076,680,.045]
 const buf=audio.createBuffer(1,Math.floor(audio.sampleRate*dur),audio.sampleRate),samples=buf.getChannelData(0)
 for(let j=0;j<samples.length;j++)samples[j]=(Math.random()*2-1)*(1-j/samples.length)**2
 const src=audio.createBufferSource(),f=audio.createBiquadFilter(),amp=audio.createGain()
 src.buffer=buf;f.frequency.value=cutoff;amp.gain.value=vol;src.connect(f);f.connect(amp);amp.connect(audio.destination);src.start()
}
function spark(x,y,color,n=8){
 for(let i=0;i<n;i++){
  const a=(i+Math.random()*.55)/n*Math.PI*2
  impact.push({x,y,vx:Math.cos(a)*(50+rand(45)),vy:Math.sin(a)*(55+rand(45)),color,born:time})
 }
}
function feedback(){
 for(let a of flights){
  const u=clamp((time-a.start)/a.duration,0,1),k=1-(1-u)**2,endX=43.5+a.j*51
  let x=a.x+(endX-a.x)*k+a.arc*Math.sin(Math.PI*u),y=a.y+(90-a.y)*k-a.lift*Math.sin(u*Math.PI)
  c.save();c.shadowBlur=12;c.shadowColor='#08262a99';c.shadowOffsetY=6
  icon(a.i,x,y,1.28-.61*k+.15*Math.sin(u*6.28),a.spin*Math.sin(u*6.28));c.restore()
  if(u>.84&&!a.arrived){spark(endX,90,T,7);a.arrived=true}
 }
 impact=impact.filter(a=>time-a.born<.26)
 for(let a of impact){
  let dt=time-a.born
  at(a.x+a.vx*dt,a.y+a.vy*dt+55*dt*dt,1-dt/.26,()=>r(-2,-4,4,8,a.color,'',2),dt*8)
 }
 if(shakeError){
  let {x,y,start}=shakeError,k=(time-start)/.24
  if(k>1)shakeError=null
  else at(x+7*Math.sin(k*20),y,1+k*.2,()=>{c.globalAlpha=1-k;e(0,0,29,29,'#c9413533','#ff7350',3);l(W,4,-7,-7,7,7);l(W,4,-7,7,7,-7)})
 }
}


