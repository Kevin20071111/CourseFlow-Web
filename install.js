if('serviceWorker' in navigator){
 let installing=false
 async function install(){
  if(installing)return
  installing=true
  try{
   const registration=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'})
   if(registration.active&&!registration.installing)await registration.update()
  }catch{/* The online event can retry a failed first install. */}
  finally{installing=false}
 }
 window.addEventListener('online',install)
 void install()
}
