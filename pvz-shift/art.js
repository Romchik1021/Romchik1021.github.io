const view=document.querySelector('#view'),ctx=view.getContext('2d'),I='#162e37',W='#fffae9',O='#ff8649',Y='#ffcc52',T='#197571',M='#9ee0c3',B='#598fbd',P='#ef928c',K='#d99c5c',D='#2e5256',L='#b8d5c9'
let c=ctx
function grain(){
 const paper=document.createElement('canvas');paper.width=paper.height=168
 const paint=paper.getContext('2d'),img=paint.createImageData(168,168)
 for(let j=0;j<img.data.length;j+=4){
  const tone=Math.floor(Math.random()*255)
  img.data.set([tone,tone,tone,255],j)
 }
 paint.putImageData(img,0,0)
 document.documentElement.style.setProperty('--paper','url('+paper.toDataURL()+')')
}
grain()
function shape(f,s,w){if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
function r(x,y,w,h,f,s='',a=0,b=2){c.beginPath();c.roundRect(x,y,w,h,a);shape(f,s,b)}
function e(x,y,a,b,f,s='',w=2){c.beginPath();c.ellipse(x,y,a,b,0,0,7);shape(f,s,w)}
function p(f,s,...q){c.beginPath();for(let i=0;i<q.length;i+=2)c.lineTo(q[i],q[i+1]);if(f)c.closePath();shape(f,s,2)}
function l(s,w,...q){c.beginPath();for(let i=0;i<q.length;i+=2)c.lineTo(q[i],q[i+1]);shape('',s,w)}
function t(v,x,y,z=15,f=I,align='center',max=408,b=700){c.fillStyle=f;c.font=b+' '+z+'px Rubik,Arial,sans-serif';c.textAlign=align;c.textBaseline='middle';c.fillText(v,x,y,max)}
function at(x,y,k,fn,a=0){c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);fn();c.restore()}
function grad(y,h,...colors){let g=c.createLinearGradient(0,y,0,y+h);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
const names='Кроссовки|Наушники|Рюкзак|Клавиатура|Мышь|Термокружка|Футболка|Шампунь|Лампа|Книга|Фен|Колонка|Сковорода|Чайник|Машинка|Мишка|Конструктор|Толстовка|Зонт|Парфюм|Кабель USB-C|Батарейки|Заколка|Брелок|Переходник|Карта памяти|Чехол|Кольцо|Помада|Флешка|Часы|Зарядный блок|Проводные наушники|Стекло|Корм 25 кг|Телевизор|Шина|Ковёр|Кресло|Гантели|Вентилятор|Карниз'.split('|')
function lit(hex,step){
 if(hex.length!=7)return hex
 return 'rgb('+[1,3,5].map(i=>clamp(parseInt(hex.slice(i,i+2),16)+step,0,255)).join(',')+')'
}
function icon(i,x,y,k=1,a=0){at(x,y,k,()=>{
const b=(x,y,w,h,f,a=4)=>r(x,y,w,h,typeof f=='string'&&f.startsWith('#')?grad(y,h,lit(f,32),f,lit(f,-22)):f,I,a),o=(x,y,d,f)=>e(x,y,d,d,f,I),u=(...q)=>l(I,3,...q)
const wrapped=smallIds.includes(i);if(wrapped){c.save();r(-23,-29,46,57,grad(-29,57,'#fffae5','#d7ded6','#fff9ec'),I,5);l('#b0b9ab',1,-21,-21,21,-21);e(0,-25,2,2,D);p('#ffffffba','',-21,3,6,-19,16,-19,-21,14);l('#fff',1,-20,-15,-20,20);c.scale(.74,.74);c.translate(0,4)}
switch(i){
case 0:p(O,I,-28,6,-10,-3,1,-17,9,-10,23,-14,26,13,-28,13);b(-29,10,56,7,W);for(let x=-24;x<24;x+=5)l(D,1,x,14,x+1,17);l(W,3,-7,-3,3,1,-1,-9,8,-4);break
case 1:c.beginPath();c.arc(0,0,20,3.14,6.29);shape('',I,7);for(let j of [-1,1])b(j*17-6,-3,13,23,Y,6);break
case 2:b(-8,-26,16,10,K);b(-20,-20,40,44,T,12);b(-15,3,30,17,M);r(-5,-13,10,9,Y);break
case 3:b(-31,-14,62,31,D);for(let j=0;j<21;j++)r(-27+j%7*8,-10+Math.floor(j/7)*7,6,5,j==6?O:W);r(-14,11,28,3,W);break
case 4:e(0,0,16,24,W,I);u(0,-24,0,-6);b(-3,-16,6,10,O);break
case 5:b(6,-11,19,24,K);b(-17,-18,32,41,O);b(-19,-22,36,9,D);l('#fff6',2,-12,-6,-12,14);t('GO',1,5,11,W);break
case 6:case 17:p(i==6?Y:B,I,-27,-10,-10,-21,10,-21,27,-10,23,i==6?0:20,15,i==6?-3:10,15,22,-15,22,-15,i==6?-3:10,-23,i==6?0:20);if(i==17)b(-11,-25,22,18,M,9);else e(0,-19,7,5,W,I);t('7',0,6,17,W);break
case 7:b(-7,-26,14,9,T);b(-14,-18,28,42,M,8);r(-12,-5,24,17,W);l('#fff9',2,-10,-11,-10,14);t('SPA',0,4,10);break
case 8:u(-12,21,5,21,-12,-6,9,-18);o(14,-4,7,Y);p(O,I,6,-23,14,-20,26,-9,4,-4);b(-21,17,29,6,T);break
case 9:b(-18,-23,36,46,O);b(-17,15,35,8,W);u(-12,-22,-12,13);t('А',3,-4,20,W);break
case 10:b(-6,0,11,25,T);p(P,I,-24,-10,10,-19,10,4,-24,0);o(9,-7,14,P);o(9,-7,7,D);for(let x of [6,9,12])l(L,1,x,-11,x,-3);u(-2,24,1,29,6,29);break
case 11:b(-15,-25,30,50,grad(-25,50,D,I));o(0,8,11,I);o(0,8,6,B);o(0,-13,6,Y);break
case 12:l(I,7,3,1,28,-19);o(-7,4,19,D);o(-7,4,14,I);break
case 13:b(4,-12,22,28,T,9);p(M,I,-10,-5,-26,-13,-12,13);b(-16,-16,33,38,M,11);b(-11,-21,23,6,T);break
case 14:b(-14,-16,29,22,B);b(-26,-6,52,19,O);for(let j of [-15,15])o(j,13,7,I);break
case 15:for(let j of [-1,1]){o(j*14,-18,8,K);o(j*12,16,8,K)}o(0,9,13,K);o(0,-9,16,K);e(0,-4,8,6,W);for(let j of [-1,1])e(6*j,-12,2,2,I);e(0,-6,3,2,I);break
case 16:for(let j=0;j<3;j++){b(-22+j*6,7-j*13,36,14,[T,O,Y][j]);for(let m=0;m<3;m++)r(-17+j*6+m*10,12-j*13,5,4,W)}break
case 18:u(0,-12,0,21,7,23,10,16);p(B,I,-25,0,-20,-12,0,-22,20,-12,25,0);p(M,I,-10,0,0,-22,10,0);break
case 19:b(-9,-25,18,12,Y);b(-17,-13,34,36,P,8);r(-12,-4,24,16,W);t('N°5',0,5,11);break
case 20:o(0,2,19,O);o(0,2,11,W);b(-18,-23,11,14,D);b(6,-22,9,13,D);break
case 21:for(let j of [-10,10]){b(j-4,-23,8,9,L);b(j-8,-19,16,40,D);r(j-7,-18,14,13,Y);t('+',j,-12)}break
case 22:for(let j of [-12,8]){b(-21,j,42,13,j<0?P:T,6);u(-13,j+7,10,j+7)}break
case 23:o(0,-13,11,W);o(0,-13,6,L);b(-13,-3,26,26,Y,10);t('★',0,11,17);break
case 24:b(-6,-22,12,16,L);b(-12,-9,24,30,I);r(-7,12,14,6,W);break
case 25:p(I,I,-16,-20,7,-20,16,-11,16,22,-16,22);r(-16,-8,32,14,O);t('64',0,0,14,W);break
case 26:case 33:b(-14,-24,28,48,i==26?P:L,6);if(i==26)b(-11,-21,10,12,I);else l(W,4,-9,12,8,-10);break
case 27:o(0,6,16,Y);o(0,6,10,W);p(M,I,-10,-16,0,-24,10,-16,0,-6);break
case 28:b(-6,-22,12,24,'#df334c');b(-9,-4,18,26,D);r(-8,0,16,5,Y);break
case 29:b(-9,-24,18,20,L);b(-12,-9,24,33,B);r(-6,12,12,5,W);break
case 30:b(-9,-26,18,52,K);o(0,0,17,W);u(0,-11,0,0,8,3);break
case 31:for(let j of [-7,7])u(j,-22,j,0);b(-17,-8,34,30,W);r(-8,10,16,5,I);break
case 32:for(let j of [-12,12]){u(j,-12,j,5,0,13,0,24);o(j,-14,8,T)}break
case 34:p(grad(-25,49,'#ffb434','#ffe68d','#ef9920'),I,-20,-25,20,-25,19,-20,23,11,21,19,23,24,-23,24,-21,17,-23,11,-19,-20);l('#a06030',1,-19,-21,19,-21);e(0,-6,11,10,K,I);p(I,'',-10,-13,-6,-16,-13,-1,-16,-6);p(I,'',10,-13,6,-16,13,-1,16,-6);e(0,-2,6,5,W);e(0,-4,3,2,I);for(let z of [-5,5])e(z,-8,1.5,2,I);r(-21,7,42,13,D);t('25 кг',0,14,11,W);break
case 35:u(-17,10,-23,21);u(17,10,23,21);b(-30,-19,60,35,I);r(-27,-16,54,29,B);p(M,'',-27,12,3,-9,16,3,27,-2,27,12);break
case 36:o(0,0,24,D);o(0,0,14,I);o(0,0,10,L);for(let j=0;j<12;j++)at(0,0,1,()=>u(1,-23,-2,-18),j*.524);break
case 37:case 41:at(0,0,1,()=>{b(-30,-9,60,18,i==37?P:K);r(-14,-8,10,16,W);if(i==37)e(27,0,5,9,O,I)},-.61);break
case 38:b(-14,-26,28,33,B,10);u(-21,-6,-17,9,17,9,21,-6);u(0,8,0,22);b(-18,3,36,10,D);u(-15,25,0,20,15,25);break
case 39:b(-26,-4,52,8,L);for(let j of [-20,20])b(j-7,-16,14,32,D);break
case 40:b(-14,18,28,6,W);u(0,0,0,18);o(0,-6,20,W);for(let j=0;j<3;j++)at(0,-6,1,()=>e(0,-9,6,9,T),j*2.094);o(0,-6,4,Y);break;default:if(i>=115)newDrawing(i,b,o,u);else extra(i,b,o,u)
}details(i);edges(i);if(wrapped){c.restore();glossPack()}},a)}

