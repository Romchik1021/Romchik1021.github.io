const cam=new THREE.PerspectiveCamera(90,1,.1,10)
let cache=null
function drawStatic(){
 if(pos==0||pos==4&&drag?.hold){scene();return}
 let tag=[pos,g.done,g.shift,g.ret,ready(),g.packed,g.order.map(v=>v.i+'-'+v.got).join(),practice,document.fonts.status,drag?.item!=null&&drag.moved,drag?.item!=null&&drag.moved?Math.floor(drag.x/140)+':'+(drag.y<477):''].join('|')
 if(cache?.tag!=tag)cache={tag,img:snapshot(pos)}
 c.drawImage(cache.img,0,0,420,800);if(pos==9)drawer(1)
}
let queue=[],flights=[],shakeError=null,peek=null,prev=0,lastSave=0
function scene(where=pos){
 let before=pos;pos=where
 c.setTransform(2,0,0,2,0,0);c.lineJoin='round';c.lineCap='round'
 wall();[desk,portal,portal,portal,bulk,rack,rack,rack,bins,rack][pos]()
 pos=before
}
const textures=Array.from({length:3},()=>{
 let a=document.createElement('canvas');a.width=840;a.height=1600;return a
})
function snapshot(where,slot=0){
 const a=textures[slot]
 c=a.getContext('2d');scene(where);c=ctx;return a
}
function project(img,angle){
 const m=new THREE.Matrix4().makeRotationY(angle)
 const point=x=>new THREE.Vector3(x,1,-1).applyMatrix4(m).project(cam)
 let a=point(-1)
 for(let j=1;j<=420;j++){
  let b=point(j/210-1),x=210*(1+a.x),w=210*(b.x-a.x),h=800+140*(a.y+b.y-2)
  if(w>0&&x<420&&x+w>0&&a.z<1&&b.z<1)c.drawImage(img,(j-1)*2,0,2,1600,x,400-h/2,w+.7,h)
  a=b
 }
}
function target(dx,dy){
 if(pos==0&&(g.delivery||g.event=='pc'))return
 let dir=0,to
 if(Math.abs(dx)>Math.abs(dy)){
  dir=Math.sign(dx)
  if(pos<4)to=(pos+dir+4)%4
  else if(pos>=5&&pos<=7)to=clamp(pos+dir,5,7)
 }else to=dy<0?[null,8,6,4,null,null,9][pos]:[null,0,0,0,3,0,0,0,1,6][pos]
 if(to==9&&g.event=='bugs')return
 if(to!=null&&to!=pos)return {to,dir,back:dy>0,box:pos==9||to==9}
}
function prepare(v){
 if(peek?.to==v.to)return peek
 v.from=snapshot(pos,1)
 if(!v.box)v.into=snapshot(v.to,2)
 v.q=0;return v
}
function move(dx,dy,commit=true){
 if(mode)return
 recoil=null
 if(anim){if(commit&&queue.length<8)queue.push([dx,dy]);return}
 let v=commit?target(dx,dy):peek
 if(!v){peek=null;return}
 anim=prepare(v);peek=null
 anim.start=performance.now();anim.end=commit?1:0
 anim.len=Math.max(50,(v.box?210:v.dir?175:205)*Math.abs(anim.end-anim.q)*(queue.length?.78:1))
 if(commit)fx(v.box?'rustle':'slide')
}
function renderTurn(v,k){
 if(v.box){
  let q=v.back?1-k:k
  c.drawImage(v.from,0,0,420,800)
  drawer(q)
 }else if(v.dir){
  r(0,0,420,800,I)
  project(v.from,v.dir*k*Math.PI/2);project(v.into,-v.dir*(1-k)*Math.PI/2)
 }else{
  let z=v.back?1-k:k
  c.drawImage(v.back?v.into:v.from,-105*z,-200*z,420+210*z,800+400*z)
  c.globalAlpha=z;c.drawImage(v.back?v.from:v.into,42*(1-z),80*(1-z),336+84*z,640+160*z);c.globalAlpha=1
 }
}
function animate(now){
 let v=anim,u=clamp((now-v.start)/v.len,0,1),k=v.q+(v.end-v.q)*(1-(1-u)**3)
 if(u<1){renderTurn(v,k);return}
 if(v.end){pos=v.to;if(v.box)fx('thunk')}
 anim=null
 if(v.lastTap&&!queue.length&&!mode)tap(...v.lastTap)
 while(queue.length&&!anim)move(...queue.shift())
 scene();if(pos==9)drawer(1)
}
function tap(x,y){
 if(mode){menuTap(x,y);return}
 if(y<58&&x>350){pauseGame();return}
 if(g.event=='bugs'&&hitBug(x,y))return
 if(g.event=='bugs'){
  if(y<123)return
  if(pos==0&&y>544&&y<604){
   const nextRoom=g.bugs[0]?.room
   if(nextRoom==4)move(-1,0)
   else if(nextRoom==8)move(1,0)
   else {move(-1,0);move(-1,0)}
   return
  }
  if(pos>=4&&pos!=9)return
 }
 if(pos&&y<123){if(y>59){let v=g.order[Math.floor((x-18)/51)];if(v)say(names[v.i]+' · '+zone(v.i))}return}
 if(!pos){
  if(g.delivery){if(y>=540&&y<=600&&x>=60&&x<=360){g.delivery=false;restock(false);next()}return}
  if(g.event=='pc'){if(y>491&&y<538&&x>=55&&x<=365){g.event='';beep();save()}else if(y>544&&y<593)say('Бумага в порядке');return}
  if(y>550&&y<604&&x>54&&x<366){if(ready())issue();else if(g.ret)move(1,0);else {move(-1,0);if(!dims[g.order.find(v=>!v.got).i])move(-1,0)}}
 }else if(pos<4&&y>640&&y<740)move(0,-1)
 else if(pos>=5&&pos<=7){
  if(y>=580&&pos==6)move(0,-1)
  else{
   let a=findOnShelf(x,y)
   if(a)collect(a.i,()=>g.shelves[pos-5][a.j]=null,a.x,a.y)
  }
 }else if(pos==9){
  if(y>695)move(0,1)
  else if(y<177){if(x>185)mix()}
  else{let a=under(x,y);if(a)collect(a.i,()=>g.bits.splice(g.bits.indexOf(a),1),a.x,a.y)}
 }else if(pos==4){let a=bulkAt(x,y);if(a)say(names[a.i]+'  ·  '+a.kg+' кг')}
}
function under(x,y){
 return g.bits.findLast(a=>{
  const u=x-a.x,v=y-a.y,cs=Math.cos(a.a),sn=Math.sin(a.a),k=bitSize(a.i)
  return Math.abs(u*cs+v*sn)<23*k&&Math.abs(v*cs-u*sn)<29*k
 })
}
function xy(ev){let b=view.getBoundingClientRect();return [(ev.clientX-b.left)*420/b.width,(ev.clientY-b.top)*800/b.height]}
view.onpointerdown=ev=>{
 if(!audio&&window.AudioContext)audio=new AudioContext();if(audio?.state=='suspended')audio.resume().catch(()=>{})
 if(!shakeOn&&window.DeviceMotionEvent?.requestPermission){shakeOn=true;DeviceMotionEvent.requestPermission().catch(()=>{})}
 const [x,y]=xy(ev)
 if(drag||!ev.isPrimary||ev.button!==0)return
 if(!mode&&y>58)g.started=true
 if(y<58&&x>350&&!mode){pauseGame();return}
 view.setPointerCapture(ev.pointerId);drag={start:performance.now(),id:ev.pointerId,x,y,x0:x,y0:y,pull:0,dx:0,dy:0,sampleTime:performance.now(),beganMode:mode}
 if(mode||anim||g.event=='bugs')return
 if(pos==9&&y>185&&y<695){
  drag.bit=under(x,y)
  if(drag.bit){drag.gripX=drag.bit.x-x;drag.gripY=drag.bit.y-y}
 }
 if(pos==4){recoil=null;drag.pack=bulkAt(x,y)}
 if(pos==8&&g.ret&&!ready()&&Math.hypot(x-210,y-569)<90)drag.item=g.order[0].i
 drag.sku=inspectSource(drag)

}
view.onpointermove=ev=>{
 if(!drag||drag.id!=ev.pointerId||mode)return
 const [x,y]=xy(ev),d=drag,dx=x-d.x0,dy=y-d.y0
 let now=performance.now(),delta=Math.max(8,now-d.sampleTime)
 d.dx=.3*d.dx+.7*(x-d.x)*1000/delta;d.dy=.3*d.dy+.7*(y-d.y)*1000/delta;d.sampleTime=now;d.x=x;d.y=y
 if(!d.moved&&Math.hypot(dx,dy)>(ev.pointerType=='touch'?10:7)){
  d.moved=true;d.hold=d.hold||performance.now()-d.start>125
  if(d.bit){g.bits.splice(g.bits.indexOf(d.bit),1);g.bits.push(d.bit)}
 }

 if(!d.moved||anim)return
 if(d.bit)return
 if(d.pack&&d.hold||d.item!=null)return

 let v=target(-dx,dy)
 if(!v){peek=null;return}
 peek=prepare(v)
 peek.q=clamp(Math.abs(v.dir?dx:dy)/(v.box?315:v.dir?325:420),0,.97)
}
view.onpointerup=ev=>{
 if(!drag||drag.id!=ev.pointerId)return
 let [x,y]=xy(ev),d=drag,dx=x-d.x0,dy=y-d.y0;drag=null
 if(d.inspecting&&!d.moved)return
 if(d.beganMode!=mode){peek=null;return}
 if(d.bit&&d.moved){
  if(dy>132&&dy>Math.abs(dx)*2&&performance.now()-d.start<260){move(0,1);return}
  toss(d,x,y);return
 }
 if(mode||Math.hypot(dx,dy)<14){
  peek=null
  if(Math.hypot(dx,dy)<14&&(!d.moved||(!d.bit&&!d.item&&!d.pack&&!d.inspecting))){
   if(!anim)tap(d.x0,d.y0)
   else if(anim.end&&!queue.length&&performance.now()-anim.start>anim.len*.61&&anim.to>=5&&anim.to<=7&&d.y0>123){
    anim.lastTap=[d.x0,d.y0]
   }
  }
  return
 }
 if(d.item!=null&&pos==8){
  if(x>=8&&x<412&&y>235&&y<476){if(bin(d.item)==Math.floor(x/140)){g.order[0].got=true;beep();launch(d.item,x,y,0);save()}else mistake('Другая секция')}
  return
 }
 if(d.pack&&d.hold){
  if(d.lock&&dy>=d.distance*.65){
   let ok=g.order.some(a=>!a.got&&a.i==d.pack.i)&&!g.ret
   collect(d.pack.i,()=>g.big.splice(g.big.indexOf(d.pack),1),x,y)
   if(!ok)bounce(d)
  }else bounce(d)
  fx('thunk')
  return
 }
 let limit=33
 if(Math.max(Math.abs(dx),Math.abs(dy))>=limit)move(-dx,dy)
 else if(peek)move(-dx,dy,false)
}
view.onpointercancel=()=>{drag=null;peek=null}
window.addEventListener('keydown',ev=>{
 if(!mode&&ev.key.startsWith('Arrow')){g.started=true;ev.preventDefault()}
 if(ev.key=='Escape'&&!anim)backAction()
 let d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[ev.key]
 if(d&&!ev.repeat&&!drag)move(...d)
})
function shake(){if(!mode&&pos==9&&time-lastShake>.6){lastShake=time;mix()}}
window.addEventListener('blur',()=>{if(!mode)pauseGame()})
window.addEventListener('devicemotion',ev=>{let a=ev.accelerationIncludingGravity;if(a&&Math.hypot(a.x,a.y,a.z)>21)shake()})
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseGame()})
window.addEventListener('pagehide',save)
function pauseGame(){
 resetMotion()
 if(!mode)mode='pause'
 save()
}
function frame(now){
 soundscape()
 requestAnimationFrame(frame)
 if(!anim&&!drag&&!peek&&!flights.length&&!impact.length&&!shakeError&&!recoil&&(time-arrival>1||mode=='home')&&now-fadeAt>350&&now-panelAt>250&&lastPanel==mode&&!(pos==9&&settle>0)&&now-prev<30)return
 if(lastPanel!=mode){panelAt=now;lastPanel=mode}
 const dt=Math.min(.1,(now-prev)/1000);prev=now
 c.setTransform(2,0,0,2,0,0)
 if(mode=='intro'){
  let u=(now-introAt)/1000;logo(u)
  if(u>2){mode='home';fadeAt=now}
  return
 }
 if(mode=='career'&&careerFrom=='home'){landing(now);careerPanel();return}
 if(mode=='home'||(homeReturn&&(mode=='settings'||mode=='dev'))){
  landing(now);if(mode!='home')menu();else fadeScreen(now);return
 }
 if(!mode){
  time+=dt
  if(g.started&&!g.delivery&&!['pc','bugs'].includes(g.event))g.elapsed+=dt*speed()
  if(g.event=='change'&&g.elapsed>4){g.event='';if(!ready()&&g.extra!=null){let a=g.order.find(v=>!v.got);a.i=g.extra;say('Клиент заменил товар');beep(470)}}
 
   if(g.event=='bugs'){tickInsects(dt);g.life-=dt
   if(g.life<=0){mistake('Проверка не пройдена');g.elapsed+=18;say('Проверка не пройдена');g.event='';save()}
  }
  if(pos==9||peek?.box||anim?.box){
   let active=anim||peek
   if(active?.box&&!active.back&&!active.pushed){awakeDrawer(118);active.pushed=true}
   physics(dt)
  }
  if(drag?.pack){
   if(!drag.moved&&!drag.hold&&now-drag.start>145){drag.hold=true;buzz(9)}
   if(drag.hold)weightStep(drag,dt)
  }
  if(time-lastSave>4){save();lastSave=time}
 }
 flights=flights.filter(a=>time-a.start<a.duration)
 c.setTransform(2,0,0,2,0,0)
 if(anim)animate(now)
 else if(peek)renderTurn(peek,peek.q)
 else drawStatic()
 if(pos==4&&recoil&&!anim&&!peek)spring()
 if(drag?.moved&&drag.item!=null)at(drag.x,drag.y,1.9,()=>{c.shadowColor='#11233288';c.shadowOffsetY=9;c.shadowBlur=12;icon(drag.item,0,0)},clamp(drag.dx*.0003,-.24,.24))
 hud();feedback();holdTip();inspect(now)
 if(mode){
  c.save()
  const u=ease((now-panelAt)/.155e3)
  c.globalAlpha=u;c.translate(0,16*(1-u));menu();c.restore()
 }
 fadeScreen(now)
}
boot()









