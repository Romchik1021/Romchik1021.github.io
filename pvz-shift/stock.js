let arrival=0
function fillBulk(first){
 const occupied=new Set()
 function place(i,x,y){
  const [w,h,kg]=dims[i]
  let cells=range(y,h).flatMap(row=>range(x,w).map(col=>row*5+col))
  if(x+w>5||y+h>5||cells.some(id=>occupied.has(id)))return false
  cells.forEach(id=>occupied.add(id));g.big.push({i,x,y,w,h,kg});return true
 }
 if(first){
  place(114,0,0);place(34,2,0);place(106,3,0);place(37,4,0)
  place(107,0,2);place(36,2,2)
  place(39,0,4)
  if(g.shift>4&&!practice&&Math.random()<.75)g.big=[]
  if(!g.big.length)occupied.clear()
 }else{
  let saved=g.big;g.big=[];for(let a of saved)place(a.i,a.x,a.y)
 }
 for(let i of shuffle([...bigIds])){
  if(g.big.some(a=>a.i==i))continue
  for(let id of shuffle(range(0,25)))if(place(i,id%5,Math.floor(id/5)))break
 }
}
function restock(first){
 const used=g.shelves.flat(),pool=shuffle(shelfIds.filter(i=>!used.includes(i)))
 fillRows(pool)
 const pool2=shuffle(smallIds.filter(i=>!g.bits.some(a=>a.i==i)))
 while(g.bits.length<36){
  let j=g.bits.length,i=pool2.pop()
  g.bits.push({i,x:62+j%6*59+rand(14),y:239+Math.floor(j/6)*76+rand(12),vx:0,vy:0,a:(Math.random()-.5)*1.8})
 }
 fillBulk(first);awakeDrawer(0);cache=null
}
function orderItems(){
 let s=g.shift,j=g.done,a=g.shelves[1].filter(Number.isInteger),bits=g.bits.map(v=>v.i),bulk=g.big.map(v=>v.i)
 let shelf=s==1?a:g.shelves.flat().filter(Number.isInteger)
 if(g.ret)return [pick([...shelfIds,...smallIds])]
 if(practice&&!j)return [pick(a),pick(bits),114]
 let list=[],target=s==1?3:Math.min(5,3+rand(2)+(s>=7?1:0))
 if(s>=4&&bulk.length&&(!j||rand(3)==0))list.push(!j&&bulk.includes(114)?114:pick(bulk))
 if(s>=3&&bits.length&&(!j||rand(3)!=0))list.push(pick(bits))
 return list.concat(shuffle(shelf).slice(0,target-list.length))
}
function newItem(){
 return pick(g.shelves.flat().filter(i=>Number.isInteger(i)&&!g.order.some(v=>v.i==i)))
}
function bulkAt(x,y){return g.big.find(a=>x>=25+a.x*74&&x<25+(a.x+a.w)*74&&y>=207+a.y*74&&y<207+(a.y+a.h)*74)}

