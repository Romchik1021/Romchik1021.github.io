function bay(n,row,y,h){
 const accent=['#b8daed','#ffe0ac','#bbe6cd'][n]
 const back=y+Math.max(1,(390-y)*.062)
 const bottom=y+h-12
 r(31,y,358,h-8,grad(y,h,'#202e30','#544439','#947253','#d2aa73'))
 r(50,back,320,bottom-back,grad(back,bottom-back,'#342f30','#735e4e','#b4906a'))
 for(let x=51;x<370;x+=31){
  l('#1818203d',1,x,back,x,bottom)
  l('#ffecbe14',1,x+1,back,x+1,bottom)
 }
 for(let x of [51,365]){r(x,back,5,bottom-back,'#16242b61')
  for(let k=0;k<4;k++)r(x+1,back+8+k*16,3,7,'#16242b86','',1)}
 p('#0002','',33,y,50,back,50,bottom-10,32,bottom)
 p('#142c3038','',388,y,370,back,370,bottom-10,388,bottom)
 p(grad(bottom-14,15,'#997759','#ebc99a'),I,52,bottom-12,368,bottom-12,390,bottom,30,bottom)
 for(let x=67;x<380;x+=50)l('#69462960',1,x,bottom-10,x+(x-210)*.09,bottom)
 p('#ffd58d0e','',100,y,167,y,137,bottom,54,bottom)
 r(33,y,354,13,grad(y,13,'#120f13b0','#160c0500'))
 l(accent,1,39,y+1,378,y+1)
 r(24,bottom,372,12,grad(bottom,12,'#819795','#39585b','#294648'),I,1,1.3)
 l('#ebd6b7',1,27,bottom+1,392,bottom+1)
 l('#27343b',1,29,bottom+10,389,bottom+10)
 if(row==0||row%3==2){
  r(65,y+1,290,4,'#eec278','',3);r(71,y+2,278,2,'#fffada','',2)
  r(66,y+4,288,23,grad(y+4,23,'#ffe99044','#ffe8a300'))
 }
}
function rackTop(n,color){
 r(14,129,392,37,grad(129,37,'#45666b','#243f45'),I,5)
 r(21,133,44,28,color,'#fff5',4,1)
 t('АБВ'[n],43,148,19,W)
 for(let x of [79,336])bolt(x,147)
 t(['ЛЕВЫЙ','ЦЕНТР','ПРАВЫЙ'][n],205,148,15,W)
 barcode(347,138,48,18)
 for(let j=0;j<3;j++)r(267+j*11,144,7,7,n==j?Y:'#122e37','',2)
}
function awning(){
 // Folded fabric valance, scallops, edge stitching and a shadow on the glass.
 r(0,329,420,48,grad(329,48,'#150c17bc','#150c1700'))
 for(let j=0;j<12;j++){
  const x=j*36-6,light=j%2,shade=light?'#e4cbb2':'#cd5736'
  p(grad(301,32,light?'#ffecca':'#ff9755',shade),'#522c2c',x+5,302,x+35,302,x+38,331,x,331)
  r(x,329,37,21,grad(329,21,light?'#fff5db':'#ed724b',shade),'#562f30',[1,1,14,14],1.4)
  l('#fff4',1,x+9,305,x+6,326)
  l('#66311f44',1,x+3,332,x+33,332)
  for(let k=0;k<4;k++)l('#ffebcb9e',1,x+6+k*7,342,x+9+k*7,342)
 }
}
function deluxeTitle(tick){
 c.save();c.shadowBlur=15;c.shadowOffsetY=6;c.shadowColor='#08111ebd'
 r(20,178,380,117,'#0c2530',I,13);c.restore()
 r(25,182,370,108,null,'#40535a',10)
 r(29,186,362,99,null,'#d7aa6f',9,1.6)
 for(let z of [40,380]){bolt(z,198);bolt(z,273)}
 l('#ed9e63',1,75,210,119,210);l('#ed9e63',1,301,210,345,210)
 t('П У Н К Т   В Ы Д А Ч И',210,209,13,Y)
 for(let j=0;j<5;j++){
  let x=101+54*j
  t('СМЕНА'[j],x,254,60,'#a95732','center',55,900)
  t('СМЕНА'[j],x,251,60,'#eeb571','center',55,900)
  c.save();c.shadowColor='#ffcf8070';c.shadowBlur=9
  t('СМЕНА'[j],x,249,60,W,'center',55,900)
  c.restore()
 }
}
function nextCat(tick){
 const u=tick%13.7
 const raised=ease((u-6.2)/.4)*(1-ease((u-8.3)/.6))
 if(!raised)return
 for(let j of [-1,1]){
  const x=289+j*10
  e(x,480,8,7,'#df8140')
  e(x,481,4,5*raised,I);e(x+1,480,1.2,1.2,W)
 }
}
function wrapping(x,y,w,h){
 r(x,y,w,h,grad(y,h,'#edc28a','#bf834e'),I,2,1.4)
 r(x+1,y+1,w*.12,h-2,'#5b291322')
 r(x+w*.39,y+1,w*.2,h-2,'#ffdea5a8')
 l('#70402c7a',1,x+3,y+3,x+w-3,y+3)
 if(h>18){
  r(x+w*.12,y+h*.38,w*.36,h*.45,W,'',1)
  for(let j=0;j<6;j++)r(x+w*.15+j*w*.05,y+h*.48,w*(j%3?.025:.043),h*.23,I)
  if(w>42)t('↑↑',x+w*.79,y+h*.42,Math.min(w*.15,14),D)
 }
}
function highlightGlass(){
 for(let x of [20,284]){
  p('#ffffff0e','',x,170,x+48,170,x-65,334,x-106,334)
 }
}
function edges(i){
 const pearl='#fff7e996',shadow='#14293c52'
 switch(i){
 case 0:l(pearl,2,-20,5,-12,2,-10,2);l(I,1,12,-5,20,-7);break
 case 2:for(let j of [-1,1]){r(16*j-3,4,6,12,K,I,1,1);e(16*j,10,1,2,D)}break
 case 3:for(let k=0;k<7;k++)r(-26+k*8,-9,3,1,D);break
 case 7:r(-9,6,18,2,T);l(D,2,-5,-26,9,-26);break
 case 8:l(pearl,2,7,-19,16,-14);e(-9,17,3,2,O);break
 case 15:for(let j of [-1,1]){e(j*6,-13,1.4,1.4,W);e(j*10,-6,2,1.5,P)}break
 case 17:for(let j of [-1,1]){r(j*16-3,12,7,5,D);e(4*j,-4,1,2,W)}break
 case 27:case 82:case 103:l(W,2,-8,-17,-3,-13,3,-17);break
 case 29:r(-5,7,10,2,M);r(-5,-21,3,4,D);r(2,-21,3,4,D);break
 case 43:l(pearl,2,4,-18,8,-17,13,-13);break
 case 44:case 119:for(let j=0;j<12;j++)at(0,0,1,()=>l(D,1,0,-15,0,-17),Math.PI*j/6);break
 case 53:l(pearl,3,6,-13,10,-10,12,-6);l(shadow,2,-21,10,22,10);break
 case 61:for(let x of [-18,18])l(shadow,1,x,-8,x,8);break
 case 64:for(let x of [7,11,15])l(I,1.4,x,-13,x,-7);break
 case 70:e(11,3,2,2,W);e(17,-4,1,1,W);break
 case 73:l(I,1,-10,-11,11,-11);l(D,2,-5,-21,6,-21);break
 case 78:l(W,2,-5,-17,-7,-13);break
 case 81:r(-12,10,5,4,Y);r(6,10,5,4,O);break
 case 107:case 109:for(let i=0;i<5;i++)l('#9c592344',1,-10,4+i*3,9,5+i*3);break
 case 120:case 121:l(pearl,2,-9,-8,2,-18);break
 case 128:l(pearl,2,-9,-15,-9,0);break
 case 142:e(0,10,2,1.2,P);break
 }
}

