// Perspective corners, shelf thickness and projected contact points share the same camera.
const lens=new THREE.PerspectiveCamera(60,420/800,1,2000)
lens.position.z=400/Math.tan(Math.PI/6);lens.updateMatrixWorld()
function plane(x,y,z){
 let v=new THREE.Vector3(x-210,400-y,z).project(lens)
 return [210+210*v.x,400-400*v.y]
}
function steel(x,y,w,h,depth,color){
 let a=plane(x,y,-depth),b=plane(x+w,y,-depth),d=plane(x,y+h,-depth),f=plane(x+w,y+h,-depth)
 if(y>400)p('#a5b8ab',I,...a,...b,x+w,y,x,y)
 else p('#23393d',I,...d,...f,x+w,y+h,x,y+h)
 p('#415d61',I,...a,x,y,x,y+h,...d)
 p('#415d61',I,...b,x+w,y,x+w,y+h,...f)
 r(x,y,w,h,color,I,2,1.3);l('#ffffff66',1,x+1,y+1,x+w-1,y+1)
}
function bolt(x,y){e(x,y,3,3,I);e(x,y-1,2,2,'#b5c2b9')}
function barcode(x,y,w,h){
 r(x,y,w,h,W,'',2)
 for(let j=3;j<w-3;j+=3)r(x+j,y+3,j%4?1:2,h-6,I)
}
function sticker(x,y,w,label,color=D){
 r(x+2,y+4,w,32,'#0003','',5);r(x,y,w,32,color,I,5,1.4)
 t(label,x+w/2,y+16,15,W);bolt(x+8,y+16);bolt(x+w-8,y+16)
}
function ground(){
 r(0,123,420,677,grad(123,670,'#b4c5bd','#fcdfac','#c3ac89'))
 r(0,476,420,324,grad(476,325,'#84948d','#dcc7a5'))
 for(let j=-4;j<=4;j++)l('#666e6755',2,210+j*37,476,210+j*171,800)
 for(let y of [507,554,641,781])l('#6a665b55',2,0,y,420,y)
}
function counter(right){
 c.save();if(right){c.translate(420,0);c.scale(-1,1)}
 // The service desk recedes towards the shop window.
 p('#26454a',I,-5,511,119,547,175,801,-5,801)
 p('#152f36',I,119,544,175,801,155,801,99,539)
 for(let j=0;j<7;j++)l('#173339',3,j*14,552,j*21,771)
 p('#a26943',I,-5,484,88,484,158,690,158,717,-5,717)
 p(grad(483,207,'#dbad7a','#f7ca91'),I,-5,484,88,484,158,690,-5,690)
 for(let y of [509,545,595,655])l('#aa785290',2,0,y,88+(y-484)*.33,y)
 l('#ffe4ac',3,1,691,156,691)
 e(35,529,39,9,'#36212466');r(-20,519,83,10,D,I,5);r(3,432,26,91,D,I,4)
 p('#213d45',I,-10,303,35,334,35,482,-10,466)
 p('#527677',I,35,334,47,331,47,478,35,482)
 e(64,626,43,11,'#78452255')
 e(91,591,15,20,K,I,3);e(91,590,10,13,'#f1bc86',I)
 r(28,563,62,63,grad(563,62,Y,'#e99338'),I,14);e(59,564,31,11,W,I);e(59,565,25,7,'#703b2c')
 l('#fff5',3,36,580,36,606)
 c.restore()
}
function portal(){
 ground()
 if(pos==3){
  r(0,123,420,366,grad(123,380,'#8e5344','#ec9463'))
  for(let j=0;j<15;j++)l('#763d3644',2,j*32,124,j*32,484)
  r(25,164,293,408,I,I,8);r(39,194,263,383,grad(195,380,'#392c33','#b77447'))
  for(let j=0;j<5;j++)r(32,183+j*15,274,14,'#5a5550',I)
  for(let x of [20,303])steel(x,166,15,424,35,'#454e51')
  sticker(72,152,196,'КЛАДОВКА', '#ab442e')
  parcel(58,315,118,146);parcel(156,390,118,146);parcel(71,457,108,97)
  at(232,389,3.8,()=>icon(106,0,0,1),.16);icon(36,107,533,2.4);icon(34,211,545,2.4)
  for(let j=0;j<12;j++)p(j%2?I:Y,'',25+j*24,600,49+j*24,600,41+j*24,615,17+j*24,615)
  counter(true)
 }else if(pos==1){
  r(0,123,420,388,grad(123,360,'#a4cdc4','#4d9a8d'))
  outside(297,138,152,298)
  r(78,198,219,218,'#ebd3a6',D,4)
  for(let j=0;j<10;j++)for(let h=0;h<8;h++)e(93+j*21,214+h*23,2,2,'#9b7954')
  sticker(97,156,182,'ВОЗВРАТЫ',T)
  for(let j=0;j<3;j++)at(122+j*61,268,1,()=>{r(-21,-37,46,74,W,I);barcode(-17,5,37,19);t('R-0'+(j+1),1,-16,13);e(0,-32,4,4,O)},(j-1)*.12)
  r(61,395,324,187,D,I,5)
  for(let j=0;j<3;j++){parcel(82+j*97,353,83,60);r(85+j*97,372,77,13,[B,Y,M][j])}
  steel(48,415,356,24,44,K)
  for(let x of [144,238,332]){r(x-37,459,76,103,T,I,6);barcode(x-19,480,38,19);r(x-15,512,30,7,I,'',4)}
  counter(false)
 }else{
  r(0,122,420,400,grad(122,390,'#203744','#9ba792'))
  for(let j=0;j<4;j++){let w=198-j*26,y=148+j*21;r(210-w,y,w*2,9,D,I);r(124+j*14,y+3,172-j*28,7,W,'',3)}
  for(let side of [0,1]){
   c.save();if(side){c.translate(420,0);c.scale(-1,1)}
   for(let j=3;j>=0;j--){let x=-40+j*41,y=181+23*j,w=74-j*9,h=93-j*14
    r(x,y,w,4*h,D,I)
    for(let k=0;k<4;k++){parcel(x+4,y+h*k+8,w-8,h-12);r(x,y+h*k,w,8,O,I)}
    steel(x+w-4,y,9,4*h,35,D)
   }c.restore()
  }
  sticker(108,192,204,'ОСНОВНОЙ СКЛАД')
  at(210,355,.37,()=>{r(-166,-212,332,416,I);for(let j=0;j<4;j++){for(let k=0;k<5;k++){let id=g.shelves[1][j*5+k];if(id!=null)icon(id,-130+k*66,j*80-172,1.04)}r(-166,-132+j*80,332,11,Y)}r(-155,126,310,72,T,I);r(-48,151,96,23,I)})
  for(let j=0;j<3;j++)p('#fff7d299','',186-j*6,584+j*30,210,567+j*30,234+j*6,584+j*30,210,577+j*30)
 }
 button(129,675,162,50,'↑   Войти',I)
}
function rack(){
 let n=pos==9?1:pos-5,color=['#427ea1','#c47831','#24766d'][n]
 ground()
 if(n==0)outside(-96,150,137,360)
 if(n==2)for(let x of [394,413])r(x,123,12,512,K,D)
 let rows=n==1?4:6,pitch=n==1?103:97; r(19,136,382,29+rows*pitch,'#294045')
 let items=shelfLayout(n)
 for(let j=0;j<rows;j++){
  let y=165+pitch*j
  bay(n,j,y,pitch)
  for(let a of items.filter(a=>Math.floor(a.j/5)==j)){
   let {i,x,y,scale,angle,floor}=a
   e(x,floor-1,Math.min(31,25*scale),5,'#20131055');e(x,floor,17*scale,3,'#20131066')
   at(x,y,1,()=>{c.shadowColor='#160f0866';c.shadowBlur=6;c.shadowOffsetX=4;c.shadowOffsetY=3;icon(i,0,0,scale,angle)})
   r(x-12,floor+5,24,9,'#f8eaca');t(String(a.j+1).padStart(2,'0'),x,floor+10,9,I)
  }
 }
 shelfLight(n);for(let x of [16,389]){
  steel(x,137,15,28+rows*pitch,16,color)
  for(let j=0;j<rows*5;j++)r(x+5,168+j*19,5,10,I,'',2)
 }
 rackTop(n,color)
 if(n==1){if(pos!=9)drawer(0)}
 
}
function drawPack(a,x,y,w,h){
 let id=a.i
 r(x+2,y+4,w-4,h-4,'#11272a','',8)
 r(x+2,y+1,w-4,h-5,grad(y,h,'#efd2a1','#c08851'),I,8)
 l('#ffebc1',2,x+10,y+5,x+w-10,y+5)
 let k=Math.min((w-10)/54,(h-18)/54)
 if(id==37||id==41){
  r(x+w/2-19,y+13,38,h-41,id==37?'#b95752':K,I,4)
  for(let z of [.23,.7])r(x+w/2-19,y+h*z,38,13,W,I)
  e(x+w/2,y+15,19,8,P,I);e(x+w/2,y+15,10,5,K,I)
 }else if(id==114){
  for(let j of [-1,1])icon(34,x+w/2+j*31,y+h*.45,1.24)
  r(x+3,y+h*.52,w-6,13,O,I);r(x+w-41,y+7,34,25,I,'',5);t('×2',x+w-24,y+20,17,W)
 }else at(x+w/2,y+h*.45,k,()=>{if(a.h>a.w&&id!=36)c.scale(1,Math.min([106,108,109,112].includes(id)?3:1.23,(h-30)/52/k));icon(id,0,0)})
 if(a.h>a.w&&![106,108,109,112,37,41].includes(id)){
   barcode(x+w/2-19,y+10,38,12)
  }
 r(x+5,y+h-24,w-10,17,'#66412e','',4)
 t((w>105?names[id]+' · ':'')+a.kg+' кг',x+w/2,y+h-15,11,W,'center',w-14)
}
function bulk(){
 ground();r(0,123,420,638,grad(123,638,'#1c3037','#39575b','#182f35'));t('КЛАДОВКА',28,162,23,W,'left')
 t('05 × 05',390,162,16,Y,'right');for(let j=0;j<5;j++)t('АБВГД'[j],62+74*j,194,12,L)
 for(let j=0;j<25;j++){let x=25+74*(j%5),y=207+74*Math.floor(j/5);r(x+1,y+1,72,72,'#37555a',I,6);l('#62827d',2,x+32,y+37,x+42,y+37);l('#62827d',2,x+37,y+32,x+37,y+42)}
 let d=drag?.hold&&drag.pack?drag:null
 for(let a of g.big)if(a!=d?.pack)drawPack(a,25+74*a.x,207+74*a.y,74*a.w,74*a.h)
 if(d){
  let a=d.pack
  liftedPack(a,(d.x-d.x0)*.24,d.pull)
  r(42,672,336,12,I,'',6);r(42,672,336*Math.min(1,d.pull/d.distance),12,d.lock?M:Y,'',6)
  t(d.lock?'Отпустите':names[a.i]+'  ↓  '+a.kg+' кг',210,719,18,W)
 }else{t('Зажмите и тяните вниз',210,646,19,W);t('Связки выдаются целиком',210,678,15,L)}
}
function bins(){
 ground()
 r(0,123,420,369,'#60948d')
 for(let j=0;j<17;j++)l('#37696355',2,j*26,123,j*26,487)
 sticker(91,153,238,'ПРИЁМ ВОЗВРАТОВ')
 steel(1,224,418,265,54,D)
 for(let j=0;j<3;j++){
  let x=9+j*136,col=[B,Y,M][j],over=drag?.item!=null&&drag.moved&&Math.floor(drag.x/140)==j&&drag.y<477
  r(x,235,130,236,grad(235,236,'#12242b','#584f45'),over?W:I,5,over?4:2)
  r(x+2,238,126,37,col,'',4);t(['Электроника','Одежда','Прочее'][j],x+65,257,15,I,'center',117)
  icon([1,6,13][j],x+65,311,.96)
  p('#97603d',I,x+9,357,x+121,357,x+111,406,x+20,406)
  p('#dba465',I,x+9,357,x+19,394,x+3,412,x+2,375)
  p('#dba465',I,x+121,357,x+111,394,x+127,412,x+128,375)
  for(let k=0;k<3;k++)at(x+36+k*28,385,1,()=>{r(-18,-31,36,55,[W,L,K][k],I,4);barcode(-11,-23,22,15)},(k-1)*.2)
  r(x+7,395,116,70,grad(394,70,'#e7b271','#b97a45'),I,3)
  r(x+48,396,28,68,'#f6d69d88');r(x+14,409,102,38,W,'',3);t('R0'+(j+1),x+38,429,17);barcode(x+60,414,51,28)
 }
 steel(0,478,420,15,70,K)
 r(0,493,420,267,grad(493,267,'#ab714c','#efbe83'))
 for(let y of [530,596,682])l('#75402e55',2,0,y,420,y)
 if(g.ret&&!ready()){
  r(133,507,154,136,W,I,7);barcode(155,610,112,23)
  if(drag?.item==null||!drag.moved)icon(g.order[0].i,210,560,1.64)
  t(names[g.order[0].i],210,674,20);t('Перетащите в нужную секцию',210,713,16)
 }else if(g.ret)sticker(105,560,210,'ВОЗВРАТ ПРИНЯТ');else {at(210,588,1,()=>{parcel(-60,-53,120,106);barcode(-41,-20,51,29)},-.12)}
}
const packets=new Map()
function packet(a,x,y){
 let sprite=packets.get(a.i)
 if(!sprite){
  sprite=document.createElement('canvas');sprite.width=184;sprite.height=222
  const old=c;c=sprite.getContext('2d');c.scale(2,2);c.lineJoin='round'
  c.shadowColor='#17212780';c.shadowBlur=6;c.shadowOffsetY=4
  icon(a.i,46,54,bitSize(a.i));c=old;packets.set(a.i,sprite)
 }
 let selected=fixed(a)
 at(x,y,selected?1.09:1,()=>{
  if(selected){c.shadowColor='#122b39ae';c.shadowBlur=22;c.shadowOffsetY=14}
  c.drawImage(sprite,-46,-54,92,111)
 },a.a)
}
function drawer(q=1){
 const y=580-403*q,b=689+14*q
 r(14,y+9,392,b-y+49,'#11222266','',12)
 r(14,y,392,b-y+32,'#354e54',I,10)
 r(20,y+4,380,b-y+7,'#88b6ae',I,7)
 r(29,y+14,362,b-y-7,grad(y,b-y,'#1c373b','#496560'),I,6)
 c.save();c.beginPath();c.rect(29,y+13,362,b-y-10);c.clip()
 if(g.up[0])r(206,y,8,520,D)
 for(let a of g.bits){
  let yy=y+15+(a.y-192)*(.94+.06*q)
  if(yy>b+55)continue
  packet(a,a.x,yy)
 }
 c.restore()
 r(12,b-7,396,61,grad(b-7,61,'#63918c','#295b5d'),I,8)
 l('#b0d7bc',3,21,b-2,399,b-2)
 for(let x of [70,350]){bolt(x,b+13);bolt(x,b+34)}
 r(91,b+3,238,47,'#143c40','',10)
 r(99,b+5,222,42,'#527d78','',9)
 for(let j of [25,47,359,381])r(j,b+6,10,38,D,I,4)
 r(110,b+6,200,39,I,'',9)
 t(q>.5?'↓   ЗАКРЫТЬ':'↑   МЕЛОЧЬ',210,b+26,16,W)
 if(q>.85){r(14,129,392,37,T,I,6);t('МЕЛОЧЬ',32,149,14,W,'left');r(193,133,208,29,D,'',6);t('Перемешать  ↻',295,148,15,W)}
}
function bitSize(i){return 1.33+i%5*.085}





