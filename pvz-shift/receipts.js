let journalPage=0,journalParent='pause'
const fiveStar=[
 'Спасибо, милый человек!','Вот это порядок на складе!','Успел на автобус!','Ладно. Придраться не к чему.','Даже упаковка как новая.','Успел до пары, спасибо!','Даже трек не успел закончиться.','Быстрее моего будильника.','Всё на месте. В путь!','Новый рекорд по скорости!','Как красиво всё упаковано!','Кот на витрине — звезда!'
]
function logSale(m,review,pay){
 const message=!review?'Без отзыва':g.ret&&m>=4?'Вернули без лишних вопросов.':m==5?fiveStar[g.customer]:m==4?pick(['Почти идеально.','Чуть подождал, но всё целое.','Всё хорошо, спасибо.']):m==3?pick(['Всё нашлось, но долго.','В следующий раз приду пораньше.']):pick(['За это время я бы сам нашёл.','Слишком долго пришлось ждать.'])
 const sale={pay,m:review?m:0,at:time,who:g.customer,msg:message,ret:g.ret,number:4100+g.shift*12+g.done-1,goods:g.order.map(a=>a.i)}
 g.sales??=[];g.sales.push(sale)
 earned=sale
}
function saleSlip(){
 if(!earned||pos||mode||time-earned.at>2.65)return
 let u=time-earned.at,go=ease(u/.225)*(1-ease((u-2.22)/.43))
 c.save();c.beginPath();c.rect(0,645,420,112);c.clip()
 at(210,603+go*93,1,()=>{
  r(-148,-47,296,105,'#35221955','',5)
  r(-146,-48,292,96,'#fff9e6','#ad976f',3,1)
  for(let j=0;j<29;j++)p('#fff9e6','',-145+j*10,47,-140+j*10,52,-135+j*10,47)
  t(earned.ret?'ВОЗВРАТ':'ЧЕК  №'+earned.number,-129,-27,13,D,'left')
  if(earned.m)for(let j=0;j<earned.m;j++)star(-21+j*15,-27,14,true)
  t('+'+earned.pay+' ₽',126,-27,17,T,'right')
  for(let j=0;j<31;j++)r(-129+j*8.4,-12,4,.9,'#ad976f')
  t(earned.msg,0,4,14,I,'center',259,550);barcode(-43,16,86,22)
 },-.025*go)
 c.restore()
}
function handoff(){
 if(!earned||pos||mode)return
 let u=(time-earned.at)/.38
 if(u<0||u>=1)return
 c.save();c.globalAlpha=1-ease((u-.59)/.41)
 at(210+108*u,356-65*Math.sin(u*2.7),1-.51*u,()=>{
  e(0,22,55,7,'#162c3944');wrapping(-42,-33,84,54)
 },.14*u)
 c.restore()
}
function journal(){
 t('Чеки смены',210,141,27)
 let list=(g.sales||[]).slice().reverse(),total=Math.max(1,Math.ceil(list.length/4))
 t('СМЕНА  '+g.shift+'     •     '+list.length+' / '+g.goal,210,182,14,T)
 if(!list.length)t('Здесь появятся выданные заказы',210,360,16)
 list.slice(journalPage*4,journalPage*4+4).forEach((a,j)=>{
  let y=207+j*94
  r(40,y,340,86,'#eee8d3','#dccdb0',8,1)
  t((a.ret?'Возврат · ':'')+types[a.who],53,y+19,15,I,'left',155)
  if(a.m)for(let k=0;k<a.m;k++)star(219+15*k,y+19,13,true)
  t('+'+a.pay+' ₽',365,y+19,15,T,'right')
  t(a.msg,54,y+41,13,I,'left',306,500)
  a.goods.forEach((v,k)=>icon(v,67+k*33,y+65,.52))
  t('№'+a.number,365,y+66,12,D,'right')
 })
 if(total>1){
  button(49,590,77,39,'‹',D);t((journalPage+1)+' / '+total,210,610,15);button(293,590,77,39,'›',D)
 }
 button(51,648,318,46,'Назад',T)
}
function journalTap(x,y){
 if(y>=644&&y<700&&x>48&&x<372)mode=journalParent
 if(y>=588&&y<=633){
  let pages=Math.ceil((g.sales?.length||0)/4)
  if(pages>1&&((x>=49&&x<=126)||(x>=293&&x<=370)))journalPage=(journalPage+(x<210?-1:1)+pages)%pages
 }
}
function openJournal(){journalParent=mode;journalPage=0;mode='journal'}

