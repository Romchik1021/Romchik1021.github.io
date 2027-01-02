const grades=['Стажёр','Оператор','Специалист','Старший смены','Управляющий','Директор']
const steps=[0,50,150,350,700,1200]
function profile(){
 return g.career??={xp:0,orders:0,perfect:0,streak:0,best:0,branches:0,helper:false,visits:Array(12).fill(0),days:{}}
}
function grade(){return steps.filter(n=>n<=profile().xp).length-1}
function dayKey(){let d=new Date();return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')}
function recordOrder(m){
 if(practice)return
 const p=profile(),clean=g.errors===(g.initialErrors||0),loyal=p.visits[g.customer]>=2
 p.visits[g.customer]++;p.orders++
 const good=clean&&m===5
 p.streak=good?p.streak+1:0;p.best=Math.max(p.best,p.streak)
 const xp=3+m+(good?2:0)
 p.xp+=xp;g.xpGain=(g.xpGain||0)+xp
 if(good){
  g.clean=(g.clean||0)+1
  const k=dayKey(),n=p.days[k]=(p.days[k]||0)+1
  if(n===5)g.daily=(g.daily||0)+60
 }
 g.quality=(g.quality||0)+m
 return (good&&loyal?10:0)+(good&&p.streak%3===0?15:0)
}
function settleShift(){
 const p=profile(),mean=(g.quality||0)/g.goal
 const rate=Math.max(0,(mean>=4.8?.20:mean>=4.5?.10:0)-.03*g.errors)
 g.service=Math.round(g.pay*rate)
 if(!practice&&!g.errors&&g.clean===g.goal)p.perfect++
 g.network=practice?0:p.branches*90
 g.bonus=g.service+(g.daily||0)+g.network
 g.wallet+=g.pay+g.bonus
}
let careerFrom='home',confirmBuy=''
function openCareer(){careerFrom=mode;confirmBuy='';mode='career'}
function careerPanel(){
 const p=profile(),j=grade(),n=p.days[dayKey()]||0
 r(0,0,420,800,'#0e242dcf');r(22,48,376,702,W,I,20)
 r(36,62,348,119,I,'',14)
 t(grades[j],52,89,22,W,'left',200);t(g.wallet+' ₽',367,89,18,Y,'right',105)
 r(52,115,316,7,D,'',3);r(52,115,316*(j===5?1:(p.xp-steps[j])/(steps[j+1]-steps[j])),7,O,'',3)
 t(p.xp+' опыта'+(j<5?'   /   '+steps[j+1]+' до звания «'+grades[j+1]+'»':'   ·   Высшее звание'),210,149,14,M,'center',320)
 t('ЗАДАНИЕ НА СЕГОДНЯ',52,211,14,T,'left')
 t(Math.min(5,n)+' / 5',366,211,18,I,'right')
 t('Пять заказов на 5 ★ без ошибок',52,240,17,I,'left')
 t(n<5?'+60 ₽ в конце смены':g.daily&&!g.finished?'Выполнено · премия в конце смены':'Выполнено · премия начислена',52,265,14,T,'left')
 r(45,291,330,92,'#e8e4ce','',12)
 ;[[p.orders,'Заказы'],[p.best,'Рекорд подряд'],[p.perfect,'Идеал. смены']].forEach(([v,s],i)=>{t(v,100+i*110,320,22,I);t(s,100+i*110,355,13,D,'center',106)})
 t('За каждые 3 идеальных заказа подряд +15 ₽',210,407,14,D)
 t('С третьего визита за идеальный заказ +10 ₽',210,431,14,D)
 t('Помощник  ·  +6 секунд со следующего заказа',210,468,14,I)
 button(49,488,322,48,p.helper?'Помощник нанят':j<2?'Нужно звание «Специалист»':confirmBuy==='help'?'Подтвердить за 900 ₽':'Нанять за 900 ₽',p.helper||j<2||g.wallet<900?D:T)
 t('Филиалы  '+p.branches+' / 3  ·  каждый даёт 90 ₽ за смену',210,564,15,I)
 const price=1800+900*p.branches
 button(49,585,322,48,p.branches>=3?'Все филиалы открыты':j<4?'Нужно звание «Управляющий»':(confirmBuy==='branch'?'Подтвердить за ':'Открыть за ')+price+' ₽',j<4||p.branches>=3||g.wallet<price?D:T)
 button(49,670,322,52,'Назад')
}
function careerTap(x,y){
 if(x<49||x>371)return
 if(y>=670&&y<=726){mode=careerFrom;return}
 const p=profile(),j=grade(),cost=1800+900*p.branches
 let action=y>=488&&y<=540&&j>=2&&!p.helper&&g.wallet>=900?'help':y>=585&&y<=637&&j>=4&&p.branches<3&&g.wallet>=cost?'branch':''
 if(action&&action===confirmBuy){
  if(action==='help'){p.helper=true;g.wallet-=900}else{p.branches++;g.wallet-=cost}
  beep();save();action=''
 }
 confirmBuy=action
}
function verifyPanel(){
 r(0,0,420,800,'#112a30cc');r(32,165,356,460,W,I,18)
 t('Проверка выдачи',210,214,24)
 t('Сверь последние цифры заказа',210,254,16,D)
 ;[['Заказ в системе',g.verify.a],['Экран клиента',g.verify.b]].forEach(([label,value],i)=>{
  r(53,285+i*77,314,63,I,'',10);t(label,67,317+i*77,15,M,'left');t(value,350,317+i*77,25,Y,'right')
 })
 t('Верное решение принесёт 20 ₽',210,460,15,T)
 button(53,498,150,58,'Выдать',T);button(217,498,150,58,'Отказать')
 t('Ошибка снизит премию',210,590,14,D)
}
function verifyTap(x,y){
 if(y<498||y>560||x<53||x>367||(x>203&&x<217))return
 const ok=(x<210)===(g.verify.a===g.verify.b)
 mode='';g.checked=true
 if(ok){g.checkPay=20;say('Код проверен · +20 ₽')}
 else mistake('Старший смены исправил ошибку')
 issue()
}
// Filtered street noise and rainfall. Stop on pause, mute or background.
let outdoor=null
function soundscape(){
 const active=audio&&sound&&options.ambience!==false&&!document.hidden&&!mode&&pos===0
 if(!active){if(outdoor){outdoor.stop();outdoor=null}return}
 if(outdoor)return
 const rain=weather()===1
 const buffer=audio.createBuffer(1,audio.sampleRate*8,audio.sampleRate)
 const data=buffer.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 const src=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain()
 filter.frequency.value=rain?2200:320
 gain.gain.value=rain?.022:.032
 src.buffer=buffer;src.loop=true
 src.connect(filter);filter.connect(gain);gain.connect(audio.destination)
 src.start();outdoor=src
}
document.addEventListener('visibilitychange',soundscape)
