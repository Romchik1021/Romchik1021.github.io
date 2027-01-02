names.push(...'Блендер|Весы|Сушилка|Миксер|Часы на стену|Плеер|Планшет|Принтер|Веб-камера|Консоль|Спортивная бутылка|Термос|Будка|Ботинок|Ваза|Кувшин|Цветок|Шляпа|Шкатулка|Ланчбокс|Мельница|Сахарница|Ананас|Фотоальбом|Кубок|Самолёт|Неоновая звезда|Панда|Слон|Барашек'.split('|'))
shelfIds.push(...range(115,30))
function newDrawing(i,b,o,u){
 const gold='#eeaa37',glass='#b4dce0'
 switch(i){
 case 115:p(glass,I,-16,-23,14,-23,10,7,-10,7);b(-17,-26,34,5,D);b(-14,6,28,18,T);o(0,15,4,W);u(-6,0,6,0);break
 case 116:b(-21,-21,42,42,M,10);b(-12,-16,24,12,W);u(0,-6,5,-12);for(let j of [-9,9])e(j,8,5,8,T);break
 case 117:for(let j of [-21,21])u(-j,24,j,-14);b(-28,-19,56,6,D);for(let j of [-17,-5,7])b(j,-14,10,26,j>0?P:B);break
 case 118:b(-19,-20,32,14,W);b(-23,-11,46,16,P);for(let j of [7,15]){u(j,5,j,13);e(j,18,4,7,null,I)}break
 case 119:o(0,0,24,K);o(0,0,19,W);u(0,-13,0,0,-10,8);o(0,0,3,O);break
 case 120:b(-14,-24,28,48,D);r(-11,-20,22,17,M);o(0,10,10,W);o(0,10,4,I);break
 case 121:b(-19,-25,38,50,I);r(-16,-21,32,38,B);p(M,'',-16,16,16,-19,16,16);e(0,21,2,2,W);break
 case 122:b(-16,-23,32,28,W);b(-25,-9,50,24,D);b(-17,5,34,19,W);u(-12,10,10,10);o(16,-3,2,M);break
 case 123:b(-14,9,28,11,D);b(-23,-16,46,28,L,13);o(0,-2,12,I);o(0,-2,6,B);o(18,-4,2,O);break
 case 124:b(-29,-14,58,28,I,7);b(-29,-14,12,28,O);b(17,-14,12,28,B);r(-13,-10,26,20,L);o(-23,-6,2,I);o(23,6,2,I);break
 case 125:b(-6,-26,12,12,D);b(-13,-16,26,40,O,8);r(-12,-7,24,18,W);t('H₂O',0,2,10);break
 case 126:b(-12,-24,24,16,K);b(-14,-12,28,37,D);u(-13,15,12,15);r(-12,14,24,5,Y);break
 case 127:b(-21,-9,42,31,K);b(-10,1,20,23,I,8);p(O,I,-29,-6,0,-25,29,-6);break
 case 128:b(-16,-19,21,36,K);b(-19,3,44,18,K);r(-18,15,42,7,D);for(let y of [-12,-4,4])u(-8,y,4,y);break
 case 129:b(-9,-25,18,27,T);e(0,7,18,18,B,I);e(0,-23,11,4,L,I);l(W,3,-10,1,-11,10);break
 case 130:o(11,1,13,W);b(-20,-14,32,36,glass,9);p(glass,I,-19,-6,-25,-21,12,-21,12,-8);r(-16,1,24,15,Y);break
 case 131:u(0,-12,0,10);for(let j=0;j<7;j++)at(0,-9,1,()=>o(0,-10,6,P),j*.9);o(0,-9,7,Y);p(O,I,-14,7,14,7,10,25,-10,25);break
 case 132:b(-16,-19,32,26,K,10);r(-16,-4,32,10,D);e(0,9,29,7,K,I);break
 case 133:b(-21,-18,42,36,'#974d42');r(-20,-3,40,5,Y);b(-6,-4,12,13,gold);o(0,2,2,I);break
 case 134:b(-10,-19,20,11,I);b(-24,-11,48,30,M,9);b(-24,-14,48,11,T);b(-7,-6,14,10,W);break
 case 135:o(0,-17,9,K);p(K,I,-6,-10,6,-10,13,23,-13,23);u(-9,-5,9,-5);u(-10,16,10,16);break
 case 136:e(0,7,21,15,W,I);b(-20,-9,40,8,B);o(0,-14,5,K);t('S',0,9,14,B);break
 case 137:for(let j of [-1,0,1])at(0,-8,1,()=>e(0,-10,5,13,T,I),j*.7);e(0,6,15,19,Y,I);for(let y of [-4,3,10])l(K,3,-9,y,0,y+6,10,y);break
 case 138:b(-20,-23,40,46,'#983c5b');b(-10,-13,22,23,W);o(1,-5,5,Y);u(-14,-20,-14,20);break
 case 139:for(let j of [-12,12])o(j,-10,10,Y);u(0,4,0,21);b(-14,17,28,7,K);p(gold,I,-15,-22,15,-22,10,0,0,7,-10,0);t('1',0,-9,14,W);break
 case 140:p(L,I,-29,3,-7,-5,-3,-23,5,-23,9,-6,29,3,8,4,5,20,12,24,-10,24,-5,19,-7,4);o(1,-10,4,B);break
 case 141:for(let j=0;j<2;j++){c.beginPath();for(let z=0;z<10;z++){let d=z%2?12:26;c.lineTo(Math.sin(z*.628)*d,-Math.cos(z*.628)*d)}c.closePath();shape(null,j?Y:I,j?4:8)}break
 case 142:for(let j of [-15,15])o(j,-14,9,I);o(0,2,21,W);for(let j of [-9,9]){o(j,-1,7,I);o(j,-1,2,W)}o(0,9,4,I);break
 case 143:for(let j of [-16,16])e(j,-5,11,14,P,I);o(0,-4,16,B);b(-5,5,10,20,B);for(let x of [-7,7])o(x,-4,2,I);break
 case 144:for(let x of [-11,11])u(x,9,x,22);e(0,0,22,16,W,I);o(-16,-6,10,D);o(-19,-8,2,W);for(let j of [-9,0,9])o(j,-12,7,W);break
 }
}
function fillRows(pool){
 for(let n of [1,0,2]){
  let rows=n==1?4:6,a=g.shelves[n]
  for(let row=0;row<rows;row++){
   let slots=range(5*row,5),empty=shuffle(slots.filter(j=>a[j]==null)).sort((i,j)=>Number(!!g.coords?.[n]?.[j])-Number(!!g.coords?.[n]?.[i]))
   let count=n==1?5:4+Number((row+n+g.shift)%3==0&&row>=g.up[4])
   for(let j of empty.slice(0,Math.max(0,count-5+empty.length)))a[j]=pool.pop()
  }
 }
 buildCoordinates()
}
function buildCoordinates(){
 g.coords=g.shelves.map((a,n)=>{
  let result=[]
  for(let row=0;row<(n==1?4:6);row++){
   let ids=range(5*row,5).filter(j=>Number.isInteger(a[j]))
   let space=342,slots=ids.map(j=>{
    let i=a[j],short=[0,3,14,52,56,61,70,77,124,132,134].includes(i)
    let scale=[42,4,19,14,44,74,75,77,67,120,123,136].includes(i)?.68:[2,15,17,50,59,61,79,81,122,127,138,143].includes(i)?1.28:1.04
    scale*=.96+Math.random()*.1
    let width=([3,0,12,13,14,18,50,52,54,56,61,63,70,117,124,132,140].includes(i)?63:52)*scale
    let angle=i==10?-.5:(Math.random()-.5)*.24
    return {j,i,width,angle,scale,height:(short?16:[118,122,125,133,136,137,139,143].includes(i)?26:23)*scale}
   })
   let total=slots.reduce((s,v)=>s+v.width,0),factor=Math.min(1,(space-24)/total)
   let gaps=range(0,slots.length+1).map(()=>.13+g.up[4]*.04+Math.random()**2),unit=(space-total*factor)/gaps.reduce((s,v)=>s+v,0)
   let x=39
   slots.forEach((v,k)=>{
    let w=v.width*factor,floor=165+(row+1)*(n==1?103:97)-16
    x+=gaps[k]*unit
    const saved=g.coords?.[n]?.[v.j]
    if(saved){
     if(saved.i==v.i)result[v.j]=saved
     else{
      const k=Math.min(factor,saved.width/v.width)
      result[v.j]={...v,x:saved.x,y:floor-v.height*k,floor,scale:v.scale*k,width:saved.width}
     }
    }else result[v.j]={...v,x:x+w/2,y:floor-v.height*factor,floor,scale:v.scale*factor,width:w}
    x+=w
   })
  }
  return result
 })
}
function shelfLayout(n){return g.coords[n].filter(a=>a&&g.shelves[n][a.j]!=null)}
function findOnShelf(x,y){
 return shelfLayout(pos-5).filter(a=>Math.abs(x-a.x)<Math.max(25,a.width*.55)&&y>=a.floor-Math.max(49,58*a.scale)&&y<=a.floor+9)
  .sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x))[0]
}
function migrate(){
 if(!g.finished&&g.revision!=3){
  let all=g.shelves.flat().filter(Number.isInteger)
  g.shelves=[[],all.splice(0,20),[]]
  all.forEach((i,j)=>g.shelves[j%2?0:2].push(i))
  fillRows(shuffle(shelfIds.filter(i=>!g.shelves.flat().includes(i))))
  if(g.event=='bugs')startCheck()
  if(g.event=='rush')g.customer=2
  if(!events.includes(g.event))g.event=''
  for(let k in g.events)if(!events.includes(g.events[k]))delete g.events[k]
  g.revision=3;save()
 }
}




