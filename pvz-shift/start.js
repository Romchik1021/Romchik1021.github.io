let introAt=0,fadeAt=-500,homeReturn=false,fromIntro=true
const ease=u=>{let k=clamp(u,0,1);return k*k*(3-2*k)}
function logo(u){
 r(0,0,420,800,'#dc1824')
 c.save();c.globalAlpha=ease(u/.53)*(1-ease((u-1.42)/.55));c.fillStyle='#fff'
 c.textAlign='center';c.textBaseline='middle'
 c.font='400 55px Kaushan, cursive'
 c.fillText('OHUENCHIK',206,377,338)
 c.font='900 29px Rubik, sans-serif'
 Array.from('Games').forEach((ch,j)=>c.fillText(ch,60+j*75,430))
 c.restore()
}
function landing(now){
 const tick=now/1000
 r(0,0,420,800,grad(0,510,'#263450','#e37a63','#ffcb84'))
 e(338,115,49,49,'#ffecb4')
 for(let j=0;j<12;j++){
  let x=j*40-9,y=79+71*Math.sin(j*23)**2
  r(x,y,39,180,'#674c5b')
  l('#493f50',3,x+9,y,x+9,y-14)
  for(let k=0;k<8;k++)r(x+6+k%2*15,y+9+Math.floor(k/2)*15,7,9,(k+j)%3?'#bd7763':'#ffc979')
 }
 r(0,159,420,490,'#1b393f')
 for(let j=0;j<21;j++)l('#294a4d',3,j*21,160,j*21,634)
 r(0,154,420,10,'#4c7470',I);for(let j=0;j<4;j++)addLight(45+110*j,300,111,'#ffb56652')
 deluxeTitle(tick);awning()
 r(20,357,380,182,'#c18252',I,5)
 for(let j=0;j<3;j++){
  let x=28+j*124
  r(x,364,116,169,grad(364,168,'#efa451','#ffe290','#b57043'),I,4)
  for(let k=0;k<3;k++){
   let yy=402+52*k
   parcel(x+8,yy-25,46,26);parcel(x+58,yy-30,47,31);r(x,yy,116,6,D)
  }
  p('#fff4','',x+2,365,x+45,365,x+2,457)
 }
 facade(now);r(0,520,420,280,grad(520,280,'#21454a','#102733'))
 r(0,512,420,13,'#c88253',I)
 // A cat naps on the ledge between deliveries.
 e(324,492,56,22+1.6*Math.sin(tick*2.7),'#ac5934',I)
 p('#df8140',I,267,486,262,451,279,462,299,461,314,448,311,488)
 e(288,488,30,22,'#df8140')
 for(let j of [-10,10])l(I,2,284+j,480,289+j,483,294+j,480)
 e(289,490,4,3,I);nextCat(tick);for(let j of [-1,1]){l(I,1,289+j*10,490,289+j*34,485);l(I,1,289+j*10,493,289+j*34,496)}
 for(let j=0;j<3;j++){let u=(tick*.35+j/3)%1;c.save();c.globalAlpha=Math.sin(u*Math.PI);t('z',316+22*u+Math.sin(u*6)*4,455-55*u,13+7*u,W);c.restore()}
 l('#914729',10,369,493,348,505,313,506,296,504+Math.sin(tick*2)*2)
 parcel(17,451,87,59);parcel(102,475,69,36)
 for(let j=0;j<7;j++){
  let x=23+j*62,y=18+30*Math.sin(j*Math.PI/6)
  l(I,2,x-62,18+30*Math.sin((j-1)*Math.PI/6),x,y)
  l(I,3,x,y,x,y+11);e(x,y+15,6,8,'#ffef9e',I);addLight(x,y+16,31+3*Math.sin(tick+j),'#ffdf8180')
 }
 t('СМЕНА  '+String(g.shift).padStart(2,'0')+'     /     '+g.wallet+' ₽     /     ★ '+avg().toFixed(2),210,555,16,M)
 button(42,583,336,60,g.finished?'Итоги смены':g.started||g.done?'Продолжить':'Начать смену')
 button(42,663,163,50,'Тренировка',T);button(215,663,163,50,'Настройки',D)
 button(42,729,336,43,'Карьера и задания',D);t('OHUENCHIK  Games     ·     2.0',210,790,11,M)
}
function goHome(){
 fromIntro=false
 save();if(practice){practice=false;load()}
 mode='home';homeReturn=true;resetMotion();fadeAt=performance.now()
}
function homeTap(x,y){
 if(mode=='intro'){mode='home';fadeAt=performance.now();return}
 if(x<40||x>380)return
 if(y>=729&&y<=777){openCareer();return}
 if(y>655&&y<722&&x>211){homeReturn=true;mode='settings';return}
 if(y>578&&y<650){mode=g.finished?'report':'';arrival=time}
 else if(y>655&&y<722&&x<210){save();practice=true;newShift(12)}
 else return
 homeReturn=false;fadeAt=performance.now()
}
function fadeScreen(now){
 let u=(now-fadeAt)/320
 if(u>=1)return
 c.save();c.globalAlpha=1-ease(u)
 if(mode=='home')r(0,0,420,800,fromIntro?'#dc1824':I)
 else landing(now)
 c.restore()
}
function backAction(){
 if(mode=='career'){mode=careerFrom;return}
 if(mode=='verify'){mode='';return}
 if(mode=='intro')homeTap(0,0)
 else if(mode=='settings'||mode=='dev')mode=homeReturn?'home':'pause'
 else if(mode=='journal')mode=journalParent
 else if(mode=='shop')mode='report'
 else if(mode=='pause')mode=''
 else if(!mode)pauseGame()
 else if(mode=='report')goHome()
}
function boot(){load();mode='intro';homeReturn=true;introAt=performance.now();requestAnimationFrame(frame)}
document.fonts.load('400 55px Kaushan').catch(()=>{})
document.fonts.load('900 29px Rubik').catch(()=>{})


