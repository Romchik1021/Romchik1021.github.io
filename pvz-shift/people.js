const types=['Бабушка','Дедушка','Торопыга','Ворчун','Модница','Студент','Меломан','Соня','Турист','Спортсмен','Художница','Весельчак','Курьер']
const patience=[1.48,1.35,.8,.88,1.04,1,1.1,1.42,1.18,.95,1.15,1,1]
const tones=['#f5c096','#dfa06d','#ffcb9c','#be7a50','#f1a573','#ae6948','#885036','#f2bf8e','#cb8652','#c38660','#eab787','#fdbe84','#d99260']
const hairColor=['#e1e4dc','#caccbc','#754537','#443539','#613033','#332a35','#1a2636','#ca603b','#b56b35','#352732','#562f28','#eb9838','#412b2b']
const coats=['#89689b','#758559','#45849a','#834737','#af365c','#e5ad32','#2d7579','#967695','#ce7641','#3168a4','#359b83','#e2a235','#df6239']
function approach(){
 let choice=pick([-1,1,-.38,.38,0].filter(v=>v!=g.path))
 g.path=choice;arrival=time;nextActor()
}
function mouth(kind,m){
 if(m<=2&&kind!=3){l(I,3,-11,35,-6,30,4,29,11,33);return}
 switch(kind){
 case 0:case 8:l('#8c4135',3,-12,28,-7,34,0,36,7,34,12,28);break
 case 1:e(0,35,6,4,'#592d2d');break
 case 2:e(-5,31,9,6,I);r(-12,27,14,4,W,'',2);break
 case 3:l(I,3,-15,36,-8,31,9,30,14,33);break
 case 4:case 10:p('#ba3653','#88303d',-14,29,-5,26,0,28,5,26,14,29,6,35,-3,36);l('#ffbd9b',2,-4,32,3,32);break
 case 5:case 11:c.beginPath();c.moveTo(-14,28);c.bezierCurveTo(-12,40,-2,37,0,29);c.bezierCurveTo(2,38,12,40,15,28);shape('',I,3);break
 case 7:e(0,32,6,8,'#723633',I);break
 case 9:l(I,3,-7,33,5,32,14,26);break
 default:p(W,I,-15,26,15,26,10,35,0,38,-10,35)
 }
}
function person(n){
 const skin=tones[n],hair=hairColor[n],coat=coats[n],hat=[5,8,12].includes(n),m=stars(),pose=action(n)
 const hurry=n==2,look=pose.look
 at(pose.x,pose.y,pose.scale,()=>{
 if([4,7,10].includes(n))r(-64,-76,128,172,hair,I,55)
 if(n==0){e(-28,-65,39,32,hair,I);for(let j of [-1,1])e(49*j,-20,26,44,hair,I)}
 if(n==1)for(let j of [-1,1])e(47*j,-9,16,30,hair,I)
 r(-87,53,174,113,grad(53,113,coat,D),I,42,3)
 r(-22,26,44,47,skin,I,20)
 if([0,4,10].includes(n)){
  for(let i=0;i<11;i++){let k=i*Math.PI/10;e(Math.cos(k)*34,55+Math.sin(k)*24,4,4,n==4?Y:W)}
 }else if(n==2||n==3||n==12){
  for(let j of [-1,1])p(W,I,j*37,54,0,73,j*20,88)
  p(O,I,0,73,9,80,5,87,11,119,-10,119,-5,87,-9,80)
 }else{l('#ffffff66',4,-38,55,-26,68,0,80,25,69,38,55);l('#ffffff80',3,-54,70,-59,111)}
 seams(n)
 at(pose.glance*.4,pose.nodY,1,()=>{
 for(let j of [-55,55])e(j,1,10,14,skin,I)
 r(-55,-65,110,123,grad(-65,125,skin,skin,'#df895e'),I,46,3)
 if(n==0){
  for(let j of [-1,1]){e(j*44,-37,22,25,hair,I);e(j*24,-56,30,22,hair,I)}
  e(0,-62,26,17,hair);l('#fff9ec',4,-38,-53,-22,-67,-10,-68)
 }else if(n==1){
  e(-18,-45,15,6,'#fff5');l('#a96648',1,-20,-25,0,-23,18,-25)
 }else if(hat){
  r(-59,-78,118,54,n==8?K:coat,I,24);r(-60,-40,130,19,D,I,9);t(n==12?'↗':n==8?'▲':'S',0,-57,23,W)
 }else if(n==4||n==10){
  p(hair,I,-56,8,-61,-36,-44,-63,4,-78,44,-59,61,-22,54,6,42,-19,20,-42,-14,-21,-46,-15)
  l('#ffba8060',5,-45,-34,-25,-40,6,-59)
  if(n==10)e(-12,-63,61,21,'#b94b40',I)
  else {for(let j of [-1,1]){e(j*24,-56,20,13,I,Y);l('#aeb6d1',2,j*24-8,-53,j*24,-61)}l(Y,3,-4,-57,4,-57)}
 }else{
  p(hair,I,-54,-4,-59,-42,-43,-66,-12,-77,28,-71,51,-51,58,-16,53,-5,36,-31,10,-21,14,-33,-31,-22,-44,-31)
  if(n==11||n==7)for(let j=0;j<6;j++)e(j*17-42,-50+Math.abs(j-2.5)*5,16,17,hair)
  if(n==2)p(hair,I,-45,-43,-61,-72,-23,-61,-27,-83,9,-65,42,-57)
 }
 for(let j of [-1,1]){
  let x=22*j,angry=n==3||m<=2
  if(n==0||n==5)e(x,3,18,16,'#fff5',n==0?'#69344b':I,3)
  if(n==1)l(hair,6,x-9,-14,x+9,-16)
  else l(hair,4,x-9,-14-(angry?-j*5:hurry?j*5:1),x+8,-14+(angry?-j*5:hurry?j*5:1))
  if(pose.blink||n==7||n==0&&m>3||n==11&&m>3)l(I,2.7,x-7,4,x,-1,x+7,4)
  else{
   if(hurry)e(x,2,10,12,W,I,1.5)
   e(x+look*4+pose.glance,2+look*5,n==3?3:4,6,I);e(x+look*4+pose.glance+1,look*5,1.3,1.3,W)
   if(n==4||n==10)l(I,3,x-6,-3,x+6,-3,x+j*10,-7)
  }
  e(j*34,17,9,4,'#dc604c66')
  if(n==4||n==0||n==10)e(56*j,13,5,7,n==0?W:Y,I)
  if(n==6)r(56*j-10,-12,21,35,B,I,8)
 }
 if(n==6){c.beginPath();c.arc(0,-7,64,Math.PI,Math.PI*2);shape('',I,8)}
 if(n==0||n==5)l(I,3,-4,1,4,1)
 l('#a45637',2,-1,6,-5,15,2,16)
 mouth(n,m)
 if(n==1||n==8)for(let j of [-1,1])at(j*15,25,n==1?1:.8,()=>e(0,0,19,9,hair,I),j*.29)
 if(hurry)e(44,14+look*8,3,6,'#b7eeff')
 if(n==3&&m<4){l('#ae3926',2,27,-26,34,-26,34,-33);l('#ae3926',2,39,-33,39,-26,44,-26)}
 if(n==4)for(let j of [-1,1]){let z=2+Math.sin(time*5+j);l(W,1,56*j-z,12,56*j+z,12);l(W,1,56*j,12-z,56*j,12+z)}
 if(n==6)for(let j of [-1,1]){e(j*65,5,4,9,M);e(j*65,5,2,6,T)}
 if(n==5||n==7)for(let j of [-1,1])for(let k=0;k<3;k++)e(j*(21+k*5),13+(k%2)*2,1.3,1.3,'#994d32')
 faceDetails(n)
 },pose.headAngle)
 greeting(pose,coat,skin)
 if(hurry)at(45,76-11*look,1,()=>{
  r(-34,-9,88,22,skin,I,11);r(0,-14,50,33,coat,I,8)
  r(-14,-18,15,37,I);e(-6,0,16,16,W,I,3);l(I,2,-6,-10,-6,0,2,3)
 },.28+look*.21)
 })
}
function personality(){
 const n=g.delivery?12:g.customer
 if(time-arrival<.22)return
 at(342,331, .94+.06*ease((time-arrival)/.4),()=>{r(-54,-15,108,30,'#102632e6',W,13,1.3);e(-39,0,5,5,n==2||n==3?O:M);t(types[n],6,1,14,W)},-.045)
}


