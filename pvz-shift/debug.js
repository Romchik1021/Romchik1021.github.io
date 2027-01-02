const options={random:true,level:1,dev:false}
try{Object.assign(options,JSON.parse(localStorage.getItem('shift_options')||'{}'));sound=options.sound!==false}catch{}
const levels=['Легко','Обычно','Сложно'],speed=()=>[.6,1,1.55][options.level],events=['bugs','pc','rush','change']
function debugDraw(){
 r(0,0,420,800,'#10252bd9');r(20,54,380,691,W,I,16)
 let dev=mode=='dev'
 t(dev?'Отладка':'Настройки',210,104,27)
 if(!dev){
 button(44,165,332,52,sound?'Звук  ·  вкл':'Звук  ·  выкл',D)
 button(44,236,332,52,'Режим разработчика  ·  '+(options.dev?'вкл':'выкл'),T)
 button(44,310,332,52,options.dev?'Открыть отладку':'Звуки улицы  ·  '+(options.ambience===false?'выкл':'вкл'),T)
 button(44,380,332,52,options.haptic===false?'Вибрация  ·  выкл':'Вибрация  ·  вкл',D)
 t('Вверх — войти, вниз — выйти',210,476,17)
 t('Крупный товар зажмите и тяните',210,512,17)
 levels.forEach((v,j)=>button(39+j*115,590,111,46,v,j==options.level?O:D))
 t('Удерживайте товар для осмотра',210,548,17)
 }else{
 t('Сложность · скорость снижения оценки',210,151,15)
 levels.forEach((v,j)=>button(39+j*115,172,111,42,v,j==options.level?O:D))
 button(44,232,332,46,'Случайные события  ·  '+(options.random?'вкл':'выкл'),T)
 t(g.delivery?'Сначала примите поставку':g.finished?'Смена завершена':'Запустить сейчас',210,311,18)
 ;['Санпроверка','Сбой компьютера','Срочный заказ','Замена товара','Завершить событие'].forEach((v,j)=>button(45,337+52*j,330,41,v,g.delivery?'#859390':D))
 }
 button(45,673,330,46,dev&&!homeReturn?'К игре':'Назад',T)
}
function debugTap(x,y){
 if(x<35||x>385)return
 if(y>=670){mode=homeReturn?'home':mode=='dev'?'':'pause';return}
 if(mode=='settings'){
 if(y>=590&&y<=640)options.level=clamp(Math.floor((x-39)/115),0,2)
 if(y>=165&&y<=220){sound=!sound;if(sound)beep()}
 if(y>=380&&y<=432){options.haptic=options.haptic===false;buzz(18)}
 if(y>=236&&y<=291){options.dev=!options.dev;if(options.dev)mode='dev';else{options.random=true}}
 if(y>=310&&y<=365&&options.dev)mode='dev'
 if(y>=310&&y<=365&&!options.dev)options.ambience=options.ambience===false
 }else{
 if(y>=170&&y<=216)options.level=clamp(Math.floor((x-39)/115),0,2)
 if(y>=230&&y<=282){
 options.random=!options.random
 if(options.random&&g.done+1<g.goal&&!Object.keys(g.events).some(j=>+j>g.done))g.events[g.done+1]=pick(events.filter(v=>v!='change'))
 }
 let j=Math.floor((y-337)/52)
 if(!g.delivery&&!g.finished&&j>=0&&j<=4&&y-337-j*52<45){
 mode='';until=0
 if(j==3&&(ready()||g.ret||!g.shelves.flat().some(i=>Number.isInteger(i)&&!g.order.some(v=>v.i==i)))){homeReturn=false;say('Нужен несобранный заказ');return}
 if(g.event=='rush')g.budget/=0.7
 g.started=true;g.event=events[j]||'';homeReturn=false;if(j==0){if(pos==9)pos=6;startCheck()}
 if(j==1)pos=0
 if(j==2){g.customer=2;g.budget*=.7;say('Срочный заказ · оплата ×1,5')}
 if(j==3){g.extra=newItem();g.elapsed=Math.max(4,g.elapsed)}
 save()
 }
 }
 try{localStorage.setItem('shift_options',JSON.stringify({...options,sound}))}catch{}
}


