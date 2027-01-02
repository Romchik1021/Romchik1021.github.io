// Choose timing and poses once per visit. Never resample a pose per frame.
let actor=null
function nextActor(){
 const seed=Math.random()
 actor={start:time,seed,period:1.55+seed*1.35,steps:2+rand(3),bounce:3+rand(5),rest:rand(17)-8,
  delay:.56+.24*Math.random(),wave:Math.random()<.39,side:pick([-1,1]),phase:Math.random()*6.28,turn:pick([-1,1])}
}
function noise(s,k){let z=Math.sin(s*733.3+k*57.17)*27813.431;return z-Math.floor(z)}
function action(n){
 if(!actor||actor.start!==arrival)nextActor()
 const a=actor,t0=Math.max(0,time-a.start),f=a.phase
 const rate=n==2?1.32:n<=1?.87:1
 let u=clamp(t0*rate/a.delay,0,1),walk=1-ease(u),path=g.path||0
 let stride=(u+.021*Math.sin(u*Math.PI*2))*a.steps*Math.PI*2
 let x=210+a.rest+(path*290-a.rest)*walk+Math.sin(stride*.5)*walk*6
 let y=267+walk*43+Math.sin(stride)*a.bounce*(.5+walk*.5)
 let t=Math.max(0,t0-a.delay/rate),segment=t/a.period,idx=Math.floor(segment),z=segment-idx
 const value=k=>noise(a.seed,idx*10+k)
 const blinkAt=.13+.63*value(1),quick=value(2)<.18
 const blink=(z>blinkAt&&z<blinkAt+.046||quick&&z>blinkAt+.093&&z<blinkAt+.133)
 const beat=clamp((z-value(3)*.33)/(.4+value(4)*.26),0,1)
 const pulse=Math.sin(beat*Math.PI)**2,sign=value(5)<.5?-1:1,kind=Math.floor(value(6)*5)
 let nod=kind==1||n==0&&kind==2,tilt=kind==3||n==4&&kind==1
 const look=n==2?Math.max(.15,pulse,Math.sin(t*2.7+f)*.38+.28):0
 const breathe=t*(1.9+.9*a.seed)*rate+f
 let headAngle=look*.16+walk*path*.11+sign*pulse*(tilt?.13:.024)
 if(n==6)headAngle+=Math.sin(t*(5.2+a.seed*2)+f)*.066
 if(n==7)headAngle+=.08+.06*Math.sin(breathe)
 let glance=kind==0||kind==4?sign*3.4*pulse:0
 x+=Math.sin(breathe*.7)*1.6+sign*pulse*(kind==4?6:1)
 y+=Math.sin(breathe)*1.8+(n==2?Math.sin(9*t+f)*1.5:0)
 const nodY=nod?pulse*(Math.sin(beat*10)*3+3):0
 return {x,y,u,t,walk,path,blink,headAngle,glance,look,nodY,sign,pulse,kind,
  greet:a.wave&&n!=2&&n!=3&&n!=7?Math.sin(Math.PI*clamp((t0-.23)/1.07,0,1))**2:0,
  hand:a.side,swing:Math.sin(t0*16+f),scale:.96-walk*(path==0?.58:.31)}
}
function greeting(p,coat,skin){
 if(p.greet<.07)return
 at(p.hand*72,130-101*p.greet,1,()=>{
  r(-17,6,34,90,grad(6,80,coat,D),I,13)
  r(-18,10,36,13,lit(coat,33),I,5)
  for(let j=0;j<4;j++)r(-15+j*8,-23-Math.sin(j)*5,8,24,skin,I,5,1.3)
  r(-15,-12,32,24,skin,I,9)
  at(-p.hand*15,0,1,()=>r(-5,-12,11,20,skin,I,6),-p.hand*.6)
  l('#9e584944',1,-7,-5,2,-3,8,-5)
 },p.hand*(.13+p.swing*.24))
}
function seams(n){
 for(let side of [-1,1]){
  p('#10262e35','',side*82,78,side*76,90,side*68,104,side*81,101)
  l('#fff4',1.4,side*57,62,side*69,67,side*76,74)
  for(let j=0;j<4;j++)l('#17233477',1.2,side*(49+j*4),64+j*2,side*(51+j*4),65+j*2)
 }
 if([3,5,6,8,9,12].includes(n)){
  r(-49,77,22,17,'#162e3780',I,3,1)
  l('#ffe6ab',2,-44,85,-38,89,-32,82)
 }
 if(n==1||n==7){
  for(let j of [-44,-18,8,34])p('#fff4','',j,90,j+9,81,j+20,90,j+9,100)
 }
}
function faceDetails(n){
 for(let side of [-1,1]){
  if(n==1||n==3||n==8){
   for(let j=0;j<6;j++){let x=side*(15+6*j),y=51-(j*j)*.72;l('#4e2d2b55',1,x,y,x-1,y-2.5)}
  }
  if(n==0||n==5){
   p('#ffffff65','',side*22-13,-1,side*22-6,-10,side*22+3,-10,side*22-11,4)
  }
  if(n==4||n==10){l('#ffd79d',1.7,side*57,9,side*58,13);e(side*29,12,5,2,'#fff2')}
 }
 if(n==0){l('#fff9',2,27,-66,40,-61,47,-50)}
 if(n==1){l('#ffd6b988',1.3,-17,-30,3,-32,18,-30)}
 if(n==9){r(-52,-34,104,12,'#fcf3c9',I,6);l(O,2,-48,-30,48,-30)}
 if(n==10){e(19,-59,6,7,O,I);e(17,-61,2,2,W)}
}
function launch(i,x,y,j){
 const side=x>335?-1:x<85?1:pick([-1,1])
 flights.push({i,x,y,j,start:time,arc:side*(12+rand(20)),lift:24+rand(24),spin:side*(.14+Math.random()*.32),duration:.208+Math.random()*.045})
}
function tickInsects(dt){
 for(let a of g.bugs){
  a.phaseTime??=a.phase;a.burst??=.2+Math.random()*.8
  a.burst-=dt
  if(a.burst<=0){
   a.paused=!a.paused
   if(a.paused)a.burst=.09+Math.random()*.31
   else {a.burst=.43+Math.random()*.95;a.speed=pick([-1,1])*(.55+Math.random()*.75)}
  }
  if(!a.paused)a.phaseTime-=dt*a.speed
 }
}


