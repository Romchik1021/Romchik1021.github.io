(async()=>{
 const note=document.createElement('div')
 note.style.cssText='position:fixed;bottom:5%;left:50%;transform:translateX(-50%);background:#112a30;color:white;padding:10px 16px;border-radius:20px;pointer-events:none;z-index:10;font:14px Rubik,sans-serif;text-align:center;width:max-content;max-width:85%'
 document.body.append(note)
 try{
 const reg=await navigator.serviceWorker.register('./sw.js')
 await navigator.serviceWorker.ready
 note.textContent=reg.waiting?'Обновление готово. Закрой все вкладки игры и открой снова':'Можно играть без интернета'
 }catch{note.textContent='Не удалось сохранить игру офлайн'}
 setTimeout(()=>note.remove(),3500)
})()
