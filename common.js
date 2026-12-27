const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const live=!!(window.CFG&&CFG.url&&CFG.key);
async function loadMenu({strict=false}={}){
 try{
  if(live){
   const r=await fetch(CFG.url+'/rest/v1/kufta_menu?id=eq.1&select=data',{headers:{apikey:CFG.key},cache:'no-store'});
   if(!r.ok)throw Error(`تعذر تحميل القائمة (${r.status})`);
   const j=await r.json();
   if(!Array.isArray(j))throw Error('استجابة القائمة غير صالحة');
   if(j[0]){
    if(!j[0].data||!Array.isArray(j[0].data.s))throw Error('بيانات القائمة غير صالحة');
    return j[0].data
   }
  }else{
   const s=localStorage.getItem('kufta');
   if(s)return JSON.parse(s)
  }
 }catch(e){if(strict)throw e}
 return structuredClone(DEFAULT)}
