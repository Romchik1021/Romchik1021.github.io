'use strict'
const rand=n=>Math.floor(Math.random()*n),pick=a=>a[rand(a.length)],shuffle=a=>{for(let j=a.length-1;j>0;j--){let k=rand(j+1);[a[j],a[k]]=[a[k],a[j]]}return a},range=(a,n)=>Array.from({length:n},(_,i)=>a+i),clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
const key='shift_v1',goods=['Органайзер','Тележка','Время проверки','Компьютер','Полки','Кондиционер']
let g,pos=0,time=0,mode='',practice=false,toast='',until=0,drag=null,sound=true,audio,anim=null,lastShake=0,shakeOn=false
let inMemory=null
function save(){
 if(practice||!g)return
 g.where=pos
 const value=JSON.stringify(g)
 inMemory=value
 try{localStorage.setItem(key,value)}catch{}
}
function load(){
 resetMotion();earned=null;until=0;flights.length=0;mode=''
 let data=inMemory
 try{data??=localStorage.getItem(key)}catch{}
 try{g=JSON.parse(data)}catch{g=null}
 if(!g||!Array.isArray(g.shelves)||g.shelves.length!=3||!Array.isArray(g.order)||!g.up||!g.shift){g=null;newShift(1)}
 else if(!g.revision&&!g.finished){let old=g;newShift(old.shift);Object.assign(g,{done:old.done,errors:old.errors,packed:old.packed,returns:old.returns,pay:old.pay});next()}
 migrate()
 mode=g.finished?'report':'';pos=Number.isInteger(g.where)&&g.where>=0&&g.where<=9&&!g.finished&&!g.delivery&&g.event!='pc'?g.where:0;awakeDrawer(0)
}
function say(s){toast=s;until=time+1.85}
function beep(f=720,d=.08){if(!audio||!sound)return;let a=audio.createOscillator(),v=audio.createGain();a.frequency.value=f;a.connect(v);v.connect(audio.destination);v.gain.value=.045;v.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+d);a.start();a.stop(audio.currentTime+d)}
function mistake(msg){g.errors++;beep(155,.17);say(msg);buzz(22)}
function newShift(s){
 resetMotion();impact.length=0;earned=null;until=0
 let old=practice?null:g
 g={career:old?.career,revision:3,sales:[],shift:s,goal:practice?6:Math.min(12,4+Math.floor(s/2)),done:0,up:old?.up||[0,0,0,0,0,0],wallet:old?.wallet||0,reviews:old?.reviews||[],shelves:[[],[],[]],bits:[],big:[],pay:0,errors:0,packed:0,returns:0,sent:[],supply:s>=5?(s>=10?[2,Math.floor((practice?6:Math.min(12,4+Math.floor(s/2)))*.7)]:[2]):[],events:{},elapsed:0}
 if(s>=5&&!practice){let list=['rush'];if(s>=8)list.push('bugs');if(s>=9)list.push('change');if(s>=10){if(rand(4)>=g.up[3])list.push('pc')}g.events[1]=pick(list);if(s>=10)g.events[g.goal-2]=pick(list.filter(v=>v!=g.events[1]))}
 if(practice)g.events={3:'bugs',5:'rush'}
 pos=0;mode='';restock(true);next()
}
function next(){
 let s=g.shift,j=g.done
 g.initialErrors=g.errors;g.checked=false;g.checkPay=0;g.verify=null
 if(!practice&&options.random&&s>=3&&j===g.goal-1){
  const a=1000+rand(9000);g.verify={a,b:rand(2)?a:a+(a%10===9?-1:1)}
 }
 approach();flights.length=0;g.started=j>0;let previous=g.customer;g.customer=pick(range(0,12).filter(n=>n!=previous&&!(n==2&&g.events[j+1]=='rush')));g.event=options.random?(g.events[j]||''):'';if(g.event=='bugs')startCheck();if(g.event=='rush')g.customer=2;g.elapsed=0
 g.ret=practice?j==1:s>=6&&j==3
 let list=orderItems()
 g.order=list.map(i=>({i,got:false}))
 if(g.event=='change')g.extra=newItem()
 g.budget=(24+(profile().helper?6:0)+g.order.length*11+9*list.filter(i=>zone(i)!='Стеллаж').length+g.up[5]*5)*(g.event=='rush'?.7:patience[g.customer])
 if(g.event=='rush')say('Спешу!  Оплата ×1,5')
 if(g.event=='change')say('Секунду, проверю заказ…')
 beep(1040,.22);save()
}
function stars(){return clamp(5-Math.max(0,Math.floor((g.elapsed-g.budget)/17)+1),1,5)}
function avg(){return g.reviews.length?g.reviews.reduce((a,b)=>a+b)/g.reviews.length:5}
function ready(){return g.order.every(v=>v.got)}
function route(){
 if(ready())return 'К монитору'
 if(g.ret)return '←   К возвратам'
 let i=g.order.find(v=>!v.got).i
 return dims[i]?'→   В кладовку':smallIds.includes(i)?'←  ←   Склад · ящик':'←  ←   На склад'
}
let earned=null
function issue(){
 if(g.finished||g.delivery||!g.order.length||!ready())return
 if(g.verify&&!g.checked){mode='verify';save();return}
 let m=stars(),review=Math.random()<(m<=2?.85:m==3?.4:.6)
 if(review){g.reviews.push(m);g.reviews=g.reviews.slice(-30)}
 let pay=Math.round((30+10*g.order.length)*(g.event=='rush'?1.5:1))
 pay+=(recordOrder(m)||0)+(g.checkPay||0);g.pay+=pay;g.done++;if(g.ret)g.returns++;else g.packed+=g.order.reduce((s,v)=>s+(v.i==114?2:1),0)
 logSale(m,review,pay);beep(890,.19)
 g.event=''
 if(g.done==g.goal){g.finished=true;settleShift();mode='report'}
 else if(g.supply.includes(g.done)){approach();g.delivery=true;g.order=[];g.elapsed=0}
 else next()
 save()
}
function collect(i,remove,x,y){
 if(!Number.isInteger(i))return
 let v=g.order.find(v=>v.i==i&&!v.got)
 if(!v||g.ret){shakeError={x,y,start:time};g.errors++;beep(145,.11);buzz(16);return}
 v.got=true;remove();fx('pick');buzz(8);launch(i,x,y,g.order.indexOf(v));save()
}
function button(x,y,w,h,msg,f=O){
 const pressed=drag&&!drag.moved&&drag.x0>=x&&drag.x0<=x+w&&drag.y0>=y&&drag.y0<=y+h
 if(pressed)y+=2
 r(x,y+(pressed?1:4),w,h,I,I,11)
 r(x,y,w,h,grad(y,h,lit(f,17),f,lit(f,-11)),I,11)
 l('#ffffff45',1.5,x+12,y+3,x+w-12,y+3)
 t(msg,x+w/2,y+h/2+1,17,f==O?I:W,'center',w-10)
}
function hud(){
 r(0,0,420,58,grad(0,58,'#214650',I));r(12,10,122,32,'#315662','',6);t(practice?'ТРЕНИРОВКА':'СМЕНА  '+String(g.shift).padStart(2,'0'),25,26,15,W,'left')
 t(g.done+' / '+g.goal,180,26,16,M);t('★ '+avg().toFixed(2),292,26,19,Y);r(365,9,42,37,D,'',8);r(378,19,5,17,W);r(389,19,5,17,W)
 if(!g.delivery&&!g.finished&&g.budget){r(12,46,338,4,D);r(12,46,338*clamp(1-g.elapsed/g.budget,0,1),4,stars()==5?M:O)}
 r(0,54,420*g.done/g.goal,4,O)
 saleSlip()
 if(pos){r(0,58,420,65,W,I);tickets(90,true);rating(346,82,20);t(g.ret?'Возврат':ready()?'К стойке':'Заказ',347,106,13)}
 let hint=['Кладовка  →     ·     ←  Возвраты','Стойка  →      ·      ←  Склад','Возвраты  →      ·      ←  Кладовка','Склад  →      ·      ←  Стойка','↓  Выйти','↓  Стойка      ·      ←  Б','А  →       ↓  Стойка       ←  В','Б  →      ·      ↓  Стойка','↓  Выйти',''][pos]
 if(pos!=9){r(0,759,420,41,I);t(hint,210,779,16,W)}
 if(g.event=='bugs'){insects();checkHud()}
 let msg=until>time?toast:g.delivery?'Курьер у стойки':g.event=='pc'?'Нужна техподдержка':''
 if(msg){r(31,128,358,37,I,'',12);t(msg,210,147,16,W)}
}
function menu(){
 if(mode=='career'){careerPanel();return}
 if(mode=='verify'){verifyPanel();return}
 if(mode=='settings'||mode=='dev'){debugDraw();return}
 r(0,0,420,800,'#10252bd9');r(23,87,374,629,W,I,18)
 if(mode=='journal'){journal();return}
 t(mode=='pause'?'Пауза':mode=='report'?'Смена завершена':'Мастерская',210,141,28)
 t('★ '+avg().toFixed(2)+'      /      '+g.wallet+' ₽',210,185,20,T)
 if(mode=='pause'){
 button(51,228,318,57,'Продолжить');button(51,307,318,57,practice?'Выйти из тренировки':'Тренировка · все зоны',T)
 button(51,387,318,57,'Настройки',D)
 button(51,466,318,54,'Чеки смены',D);if(!practice)button(51,538,318,44,'Карьера и задания',T)
 t('Два поворота от стойки — склад',210,594,16);button(51,630,318,51,'Главное меню',T)
 }else if(mode=='report'){
 rewardCard();if(!practice)button(51,672,318,35,'Карьера и задания',D)
 if(!practice)button(51,523,156,53,'Улучшения',T);button(practice?51:216,523,practice?318:153,53,'Чеки смены',D)
 button(51,604,318,57,practice?'Выйти из тренировки':'Следующая смена')
 }else shop()
}
function price(j){return 150*(1+g.up[j])}
function menuTap(x,y){
 if(mode=='career'){careerTap(x,y);return}
 if(mode=='verify'){verifyTap(x,y);return}
 if(mode=='journal'){journalTap(x,y);return}
 if(mode=='intro'||mode=='home'){homeTap(x,y);return}
 if(mode=='settings'||mode=='dev'){debugTap(x,y);return}
 if(x<40||x>380)return
 if(mode=='pause'){
 if(x<51||x>369)return
 if(y>225&&y<290)mode=''
 else if(y>305&&y<370){if(practice){practice=false;load()}else{save();practice=true;newShift(12)}}
 else if(!practice&&y>=538&&y<=584)openCareer()
 else if(y>=466&&y<=521)openJournal()
 else if(y>385&&y<449){homeReturn=false;mode='settings'}else if(y>625&&y<688)goHome()
 }else if(mode=='report'){
 if(x<51||x>369)return
 if(!practice&&y>=672&&y<=710){openCareer();return}
 if(y>519&&y<580){if(practice||x>=216)openJournal();else if(x<=207)mode='shop'}
 if(y>600&&y<670){if(practice){practice=false;load()}else newShift(g.shift+1)}
 }else if(y>=608&&y<=667&&x>=50&&x<=370)mode='report'
 else {let j=Math.floor((y-218)/61);if((y-218)%61<54&&j>=0&&j<6&&g.up[j]<3&&g.wallet>=price(j)){g.wallet-=price(j);g.up[j]++;beep();save()}}
}




