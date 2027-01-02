// Vector detail pass for product illustrations. Cards, held items and stock share the art.
function details(i){
 const shine='#fff9',shade='#12252947'
 function arc(x,y,d,a,b,f,w=2){c.beginPath();c.arc(x,y,d,a,b);shape('',f,w)}
 switch(i){
 case 0:p('#ab3a31','',4,8,21,-8,24,7);l(Y,2,-15,6,-5,7,10,-3);break
 case 1:arc(0,0,20,3.35,5.94,L,2.4);for(let z of [-1,1]){r(z*14-3,1,6,16,D,'',3);l(shine,1.8,z*20,3,z*20,13)}break
 case 2:r(-13,6,26,2,D);r(3,8,3,6,K);l('#e2fbcc',1,-13,-5,-13,-10,-9,-14);e(0,-8,3,3,O);break
 case 4:arc(0,0,12,1,2.2,L);l('#bdd6d8',1,-12,-4,-1,2,12,-4);break
 case 5:case 125:case 126:l('#fff7',1.3,-9,-10,-9,12);l(shade,3,8,-9,8,16);break
 case 6:case 17:l(shade,2,-13,17,13,17);l(shine,2,-21,-9,-12,-16);if(i==17){p(D,'',-10,15,-5,9,5,9,10,15);l(W,1,-4,-10,-4,-2);l(W,1,4,-10,4,-3)}break
 case 9:r(-7,17,23,1,K);p(T,'',6,16,12,16,12,26,9,22,6,26);l(Y,1,-7,-18,13,-18);break
 case 11:arc(0,8,9,3.5,5.7,L);e(0,8,3,3,I);e(0,-13,2,2,I);break
 case 12:arc(-7,4,16,2.7,4.7,L);e(24,-16,1.6,1.6,K);break
 case 13:r(-13,-3,27,6,W);r(-12,5,25,2,T);l(shine,2,-11,-7,-11,11);break
 case 14:l(I,2,0,-15,0,-6);l(shine,1,-10,-8,-4,-14);r(-25,-2,7,5,Y,'',2);for(let x of [-15,15])e(x,13,3,3,L);break
 case 15:for(let k of [-1,1]){e(15*k,-19,4,4,P);e(12*k,17,5,4,'#ffdea4');p(O,I,0,7,7*k,2,7*k,11)}break
 case 19:l(shine,2,-12,-9,-12,-6);r(-6,-19,12,2,W);break
 case 20:arc(0,2,15,.8,4.8,W,1.2);break
 case 23:t('★',0,10,13,D);break
 case 26:e(-6,-17,2.7,2.7,B);l(shine,1,6,-19,6,18);break
 case 35:p('#fff3','',-26,-15,-9,-15,-25,2);e(20,14,1,1,M);break
 case 36:case 110:arc(0,0,20,3.3,4.6,'#a4b4b2');break
 case 42:e(7,6,8,4,O);arc(0,0,17,.6,1.55,shine);break
 case 43:case 76:arc(0,0,19,3.7,4.45,shine,3);break
 case 45:case 123:arc(i==45?2:0,i==45?2:-2,9,3.4,5.45,shine);break
 case 46:l(shine,2,-16,-6,3,-6);r(-11,3,13,6,D,'',2);break
 case 48:l('#fff9',3,-15,-3,-15,12);r(-10,7,24,2,Y);break
 case 49:for(let x of [-3,2])for(let y of [-19,-10,-3])e(x,y,1,1,W);e(9,-12,4,4,P);break
 case 51:l('#ffdeae',1,-9,11,19,-22);l('#ffdeae',1,-6,13,21,-20);break
 case 55:l(Y,2,-12,15,16,15);break
 case 57:l(shade,2,-18,-3,-8,5,8,5,18,-3);break
 case 58:case 59:case 61:l(shine,2,-10,11,11,11);break
 case 65:l('#b5c3be',2,-10,-16,15,-16);break
 case 66:for(let j=0;j<6;j++)l(D,2,-19+j*5,16-j*1.6,-17+j*5,19-j*1.6);break
 case 69:for(let j=-13;j<=-4;j+=3)l(I,1,j,-3,j,11);break
 case 75:case 95:r(-7,-16,14,2,'#fff7');break
 case 78:p(O,'',-6,19,0,29,6,19);e(1,-8,2,2,W);break
 case 81:r(-6,10,12,4,Y);for(let j of [-7,7])e(j,-7,1.5,1.5,I);break
 case 115:case 129:case 130:l(W,2,-7,-12,-6,-3);break
 case 127:r(-17,5,6,10,W);break
 case 139:case 143:arc(0,0,12,3.7,4.6,shine);break
 }
}
function glossPack(){
 l('#ffffffce',1.4,-20,-17,-20,17,-16,23)
 p('#ffffff4a','',-20,14,-20,8,12,-20,20,-20)
 p('#ffffff47','',-6,25,21,0,21,9,4,25)
 l('#7f9d99',1,-20,25,19,25)
 for(let j=0;j<8;j++)r(-17+j*4,-23,2,1.2,'#abb8ad')
}
function garden(x,y,w,h){
 const stage=g.done/g.goal,night=stage>.73,late=stage>.43
 r(x-8,y-8,w+16,h+16,W,I,3)
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip()
 r(x,y,w,h,grad(y,h,night?'#26345b':late?'#ba716c':'#58b1c7',night?'#ab7685':late?'#ffbf74':'#ffebc1','#ead29a'))
 if(x>0&&weather()!=1){
  let sx=x+100,sy=y+61+stage*42
  e(sx,sy,45,45,'#fff4c328');e(sx,sy,26,26,'#fff0bb')
  if(night)e(sx+10,sy-7,24,24,'#514469')
 }
 for(let j=0;j<5;j++){
  let a=(j*107+time*3)%600-93,b=y+25+(j*33)%79
  if(night)e(a,b,1.5,1.5,W)
  else{r(a,b,62,11,'#ffffff8e','',6);e(a+21,b,12,9,'#ffffffa6')}
 }
 for(let j=0;j<8;j++){
  let a=x+j*43,b=y+110+(j*41)%73
  r(a,b,43,h,j%2?'#978c84':'#7b8888');r(a,b,7,h,'#23384a2a')
  r(a-1,b-5,45,6,'#4e666a')
  l(D,1,a+13,b-19,a+13,b-4);l(D,1,a+7,b-15,a+19,b-15)
  for(let k=0;k<8;k++){let wx=a+10+k%2*17,wy=b+7+Math.floor(k/2)*22;r(wx,wy,10,13,(night?k%4:k%3==0)?'#ffd67d':'#3e5a63');l('#bebdb48c',1,wx-1,wy+13,wx+11,wy+13)}
 }
 for(let j=0;j<10;j++){let sx=x+j*32,sy=y+h-37-15*Math.sin(j);e(sx,sy,31,34,night?'#244447':'#3b7865');e(sx-8,sy-13,22,19,night?'#325858':'#61996a')}
 roadside(x,y,w,h,night);skyMotion(x,y,w,h,time);p('#ffffff30','',x,y,x+72,y,x-13,y+145);p('#ffffff15','',x+w,y+32,x+w,y+90,x,y+h,x,y+h-65)
 c.restore()
 r(x+w*.48,y,8,h,W,I);r(x,y+h-74,w,8,W,I)
}
function star(x,y,z,active){
 at(x,y,z/22,()=>{
  c.beginPath()
  for(let n=0;n<10;n++){let d=n%2?5:10;c.lineTo(Math.sin(n*Math.PI/5)*d,-Math.cos(n*Math.PI/5)*d)}
  c.closePath();shape(active?grad(-10,20,'#ffdf67','#f59b27'):'#c8caba',active?'#ba6721':'#9daaa4',1.25)
  if(active)l('#fff2a1',1.7,-5,-2,-2,-3,0,-7)
 })
}
function rewardCard(){
 const lines=[['Клиенты / товары / возвраты',g.done+' / '+g.packed+' / '+g.returns],['Ошибки (−3 п.п. за каждую)',g.errors],['Опыт','+'+(g.xpGain||0)],['Зарплата',g.pay+' ₽'],['За качество','+'+(g.service??g.bonus)+' ₽'],['Задание / филиалы',(g.daily||0)+' / '+(g.network||0)+' ₽']]
 r(49,214,322,290,'#efe5c8','',11)
 lines.forEach(([key,value],j)=>{
  let y=239+37*j
  t(key,69,y,16,D,'left',185,500);t(value,350,y,17,j==5?T:I,'right')
 })
 for(let j=0;j<26;j++)r(63+j*11,448,6,1.3,'#937f61')
 t('Итого за смену',68,476,16,I,'left');t((g.pay+g.bonus)+' ₽',350,476,23,T,'right')
}
function badge(j,x,y){
 at(x,y,.76,()=>{
  e(0,0,23,23,'#ffffff30')
  if(j==0){r(-15,-12,30,24,Y,I,3);l(I,3,0,-11,0,11);l(I,3,0,0,14,0)}
  if(j==1){l(W,4,-17,-14,-12,-14,-7,9,17,9);r(-6,-9,20,15,K,I);for(let v of [-5,13])e(v,14,4,4,Y,I)}
  if(j==2)icon(119,0,0,.7)
  if(j==3){r(-17,-14,34,24,M,I,4);l(W,3,0,10,0,15);l(W,3,-8,15,8,15)}
  if(j==4){for(let z of [-13,0,13])l(Y,3,-16,z,16,z);for(let z of [-15,15])l(W,3,z,-16,z,16)}
  if(j==5)icon(40,0,0,.8)
 })
}
const perks=['Разделение мелочей','Легче тянуть груз','Ещё 8 с на поиски','Меньше сбоев','Свободнее на полках','Ещё 5 с на заказ']
function shop(){
 goods.forEach((v,j)=>{
  let y=218+j*61,can=g.wallet>=price(j)&&g.up[j]<3
  r(40,y,340,54,can?T:D,I,9)
  badge(j,66,y+27);t(v,93,y+18,15,W,'left',164);t(perks[j],93,y+38,12,L,'left',160,500)
  for(let n=0;n<3;n++)r(260+n*10,y+23,7,9,g.up[j]>n?Y:'#112e34','',1)
  t(g.up[j]==3?'MAX':price(j)+' ₽',363,y+28,16,can?Y:W,'right')
 })
 button(51,608,318,55,'Назад')
}
function addLight(x,y,rad,tint){
 let g1=c.createRadialGradient(x,y,0,x,y,rad);g1.addColorStop(0,tint);g1.addColorStop(1,'#ffdd9900')
 r(x-rad,y-rad,rad*2,rad*2,g1)
}
function shelfLight(n){
 const h=n==1?103:97
 for(let j=0;j<(n==1?4:6);j++){
  let y=166+j*h
  r(33,y,354,h-13,grad(y,h,'#0000004a','#21190d00','#f4bf760e'))
  r(48,y+1,324,2,'#ffe8b389','',2)
  p('#ffdb8d14','',66,y,131,y,96,y+h-14,35,y+h-14)
  for(let x of [36,384])bolt(x,y+h-7)
 }
}

