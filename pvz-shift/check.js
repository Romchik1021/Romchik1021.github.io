// Paths in local view coordinates. Each insect stays on its surface.
const tracks={
 4:[[14,244,14,522],[406,566,406,310],[45,595,358,600],[49,715,348,719]],
 5:[[44,263,362,263],[24,180,24,685],[66,553,358,553]],
 6:[[40,366,353,366],[395,446,395,179],[60,478,355,478]],
 7:[[396,180,396,687],[66,454,350,454],[66,652,367,652]],
 8:[[42,538,374,552],[46,718,381,730],[22,213,393,214],[405,265,405,471]]
}
function startCheck(){
 g.life=58+g.up[2]*8;g.bugs=[]
 for(let room of [4,5,6,7,8]){
  const count=room==4||room==8?2:1
  for(let track of shuffle(range(0,tracks[room].length)).slice(0,count)){
   g.bugs.push({room,track,phase:Math.random()*6.28,kind:rand(3),speed:.45+Math.random()*.55})
  }
 }
}
function bugPoint(a){
 let [x,y,X,Y]=tracks[a.room][a.track],z=a.phaseTime??a.phase,u=.5+.46*Math.sin(z+.25*Math.sin(3*z)),s=Math.sin(z*12)*2
 return [x+(X-x)*u+(x==X?s:0),y+(Y-y)*u+(x!=X?s:0),Math.atan2(Y-y,X-x)+(Math.sign(a.speed)*Math.cos(z+.25*Math.sin(3*z))>0?Math.PI:0)]
}
function insects(){
 if(anim||peek)return
 for(let a of g.bugs.filter(a=>a.room==pos)){
  let [x,y,angle]=bugPoint(a)
  at(x,y,[.86,1,1.08][a.kind],()=>{
   e(-1,3,14,8,'#0c141b66')
   for(let j of [-1,1]){
    for(let h of [-1,0,1]){
     let bend=Math.sin((a.paused?0:time*28)+h*2)*j*3
     l('#29181c',2,h*6,0,h*7+bend,j*8,h*10+bend-3,j*11)
    }
    l('#29181c',1.5,9,j*2,16,j*6,21,j*8)
   }
   e(0,0,12,6,['#8d4424','#5c2920','#b66b2f'][a.kind],'#271415')
   l('#ffc168',1.4,-9,0,6,0);e(8,0,5,5,'#3b1a14');e(9,-2,1.2,1.2,Y)
  },angle)
 }
}
function checkHud(){
 const rooms=[4,5,6,7,8],names=['Клад.','А','Б','В','Возвр.']
 r(0,57,420,66,I);t('САНПРОВЕРКА',12,74,14,Y,'left')
 t('Осталось  '+g.bugs.length,210,74,14,W);t(Math.ceil(g.life)+' с',403,74,15,Y,'right')
 rooms.forEach((v,j)=>{
  let count=g.bugs.filter(a=>a.room==v).length
  r(9+j*81,89,76,27,count?pos==v?O:D:T,'',5)
  t(names[j]+(count?'  '+count:'  ✓'),47+j*81,103,13,count&&pos==v?I:W)
 })
}
function hitBug(x,y){
 let j=g.bugs.findIndex(a=>{let [bx,by]=bugPoint(a);return a.room==pos&&Math.hypot(x-bx,y-by)<32})
 if(j>=0){
  g.bugs.splice(j,1);beep(300+g.bugs.length*40);buzz(12);spark(x,y,Y,6)
  if(!g.bugs.length){g.event='';g.pay+=35;say('Проверка пройдена   +35 ₽')}
  save();return true
 }
 return false
}

