function wall(){
 r(0,0,420,800,grad(0,610,'#e1ca9f','#fff2d6','#ccad84'))
 for(let j=0;j<7;j++)l('#90693620',1,j*75,0,j*75,620)
 r(0,424,420,185,T);r(0,411,420,15,D,I);r(0,592,420,17,D)
 r(0,609,420,191,'#b3b7a3')
 for(let j=-4;j<=4;j++)l('#939d8c',2,210+j*82,609,210+j*177,800)
 for(let y of [643,695,775])l('#939d8c',2,0,y,420,y)
 r(0,58,420,8,'#86542340')
}
function outside(x,y,w,h){garden(x,y,w,h)}
function parcel(x,y,w,h){wrapping(x,y,w,h)}
function tickets(y,small=false){
 let n=g.order.length,step=small?51:Math.min(76,335/n)
 g.order.forEach((v,j)=>{let x=(small?18+n*step/2:210)+(j-(n-1)/2)*step
 let w=step*.88,h=step*.9
 r(x-w/2,y-h/2+2,w,h,'#49331820','',9)
 r(x-w/2,y-h/2,w,h,v.got?grad(y-h/2,h,'#d4f4d8',M):grad(y-h/2,h,'#fffefa','#f5e7cc'),v.got?T:'#d7c8aa',9,1.3)
 e(x,y+step*.29,step*.28,step*.05,'#36231715')
 if(!flights.some(a=>a.j==j))icon(v.i,x,y,small?.67:.94)
 if(v.i==114&&!v.got){r(x+1,y-23,24,17,O,I,5);t('×2',x+13,y-14,12)}
 if(v.got&&!flights.some(a=>a.j==j)){e(x+step*.32,y-step*.32,11,11,T);t('✓',x+step*.32,y-step*.32,15,W)}
 })
}
function rating(x,y,z=22){for(let j=0;j<5;j++)star(x+(j-2)*z,y,z,j<stars())}
function desk(){
 outside(-32,96,164,293);outside(276,96,170,293);highlightGlass()
 r(127,61,163,316,grad(61,306,'#348c82','#145b5f'),I);
 for(let j=0;j<10;j++){let x=133+j*17;l('#112d352e',2,x,64,x,360);l('#ffffff0d',1,x+1,64,x+1,360)}
 addLight(210,133,141,'#ffde8b38');r(135,85,146,85,I,'#f8cb8c',6);l('#6a4e40',2,159,56,159,85);l('#6a4e40',2,253,56,253,85)
 t('СМЕНА',210,117,29,W);t('ПУНКТ  ВЫДАЧИ',210,148,12,Y);bolt(144,94);bolt(272,94)
 e(54,159,36,36,"#23312f44");e(53,155,33,33,W,I,4);for(let j=0;j<12;j++)at(53,155,1,()=>l(I,2,0,-28,0,-25),j*Math.PI/6);clockFace();at(53,155,1,()=>l(O,2,0,5,0,-24),time*.105);e(53,155,3,3,O)
 at(366,222,1,()=>{l(D,2,-38,-14,0,-52,38,-14);e(0,-52,4,4,I);r(-52,-19,104,38,'#ca4a32',I,6);r(-48,-15,96,30,null,W,4,1);t('ОТКРЫТО',0,1,15,W)},-.067)
 for(let j=0;j<3;j++){let x=309+j*39,y=72+[0,17,5][j];l(I,2,x,55,x,y+18);addLight(x,y+23,39+Math.sin(time*2+j)*2,"#ffe89aaf");e(x,y+21,7,10,Y,I);lights(x,y+21,21,time+j*1.35);r(x-6,y+5,12,13,D,I,3);e(x,y+22,3,5,W)}
 p('#ffedac22','',0,196,94,77,132,77,0,278)
 person(g.delivery?12:g.customer);personality();handoff()
 for(let j=0;j<7;j++)at(33,352,1,()=>e(0,-37,11,37,j%2?M:T,I),j*.43-1.3)
 p('#b8623d',I,-3,339,63,339,56,381,6,381);r(-6,338,72,12,'#e48c58',I,4);l('#ffdd99',2,3,344,61,344)
 r(0,365,420,66,D,I);r(0,367,420,15,'#edc691',I)
 r(0,422,420,378,grad(422,378,'#b97d50','#edbf84','#d79d61'),I)
 for(let j=-4;j<=4;j++){l('#9b633e77',1.5,210+j*44,422,210+j*126,767);l('#ffd79a',1,211+j*44,422,211+j*126,767)}
 for(let j=0;j<6;j++){let y=427+j*27+j*j*7;l('#aa734b',2,0,y,420,y);l('#ffe3ac',2,0,y+2,420,y+2);l('#bc8155',2,j*91%320,y+18,j*91%320+70,y+18)}
 for(let j=0;j<24;j++){
  const y=610+(j*53)%156,a=(j*131)%427
  l('#9f593425',1.4,a-43,y+1,a-17,y,a,y+1,a+15,y+2,a+45,y+1)
 }
 e(209,675,146,18,'#3a211b40');r(169,611,82,61,D,I);r(110,659,200,19,D,I,9)
 r(16,397,388,254,"#361c1455","",23);r(22,385,376,258,I,I,18);r(22,379,376,255,grad(379,255,"#678480","#26454d","#1b3439"),I,17,3);l("#9db2a4",2,43,382,378,382);r(34,391,352,222,'#f6f2df',I,8)
 e(210,623,3,3,M);l("#decfb4",1,52,438,368,438);for(let x of [51,58,65,72,79,86])r(x,620,3,7,I);barcode(303,617,50,12)
 if(g.delivery){
 t('Поставка',210,422,24);drawIcons();button(61,544,298,51,'Принять коробки')
 }else if(g.event=='pc'){
 t('Терминал завис',210,427,25);t('Поддержка · Что случилось?',210,465,17)
 button(55,493,310,40,'Не отвечает экран');button(55,548,310,40,'Нет бумаги',D)
 }else{
 t(g.ret?'ВОЗВРАТ':'ЗАКАЗ  №'+(4100+g.shift*12+g.done),54,418,18,I,'left')
 rating(308,418,23);tickets(477)
 g.order.forEach((v,j)=>{let step=Math.min(76,335/g.order.length);let lines=names[v.i].replace('Будильник-куб','Часы').split(' ');if(lines.length>1&&lines[0].length>3){t(lines.shift(),210+(j-(g.order.length-1)/2)*step,520,11,I,'center',step-6,500);t(lines.join(' '),210+(j-(g.order.length-1)/2)*step,533,11,I,'center',step-6,500)}else t(lines.join(' '),210+(j-(g.order.length-1)/2)*step,527,12,v.got?T:I,'center',step-7,500)})
 if(g.event=='bugs')button(59,552,302,47,'Осмотреть помещения');else if(ready())button(59,552,302,47,g.ret?'Завершить возврат':'Выдать заказ')
 else {r(53,551,314,48,grad(551,48,"#27877b",T),'',8);t(route(),210,575,17,W)}
 }
 p('#51332655','',87,696,323,696,354,761,54,761);p(D,I,86,690,316,690,342,753,58,753)
 for(let j=0;j<44;j++){let row=Math.floor(j/11);if(j>=36&&j<=40){if(j==36)r(145,738,110,10,W,I,2,1);continue}r(94-row*7+j%11*(19+row*1.5),696+row*14,16+row*1.5,10,j==32?O:'#ccddce',I,2,1)}
 e(383,719,38,14,'#5d33254d');e(409,676,14,17,W,I,4);r(352,663,56,55,Y,I,10);e(380,664,28,10,W,I);e(380,665,22,6,'#60372b');brandVan(380,693,.85);l('#fff9',2,358,677,358,706)
 for(let j=0;j<2;j++){let v=(time*.53+j*.5)%1; c.globalAlpha=(1-v)*.55;l(W,2,374+j*12,655-v*15,378+j*12,645-v*15,375+j*12,638-v*15);c.globalAlpha=1}
 at(29,678,1,()=>{r(-12,0,24,57,D,I,6);r(-25,-20,50,37,I,I,8);r(-19,-11,38,12,ready()&&!g.delivery?M:O,'',4);l(W,1,-14,-6,14,-6);addLight(0,-6,25,ready()?'#aaffcc80':'#ff793d60')},-.33)
}






