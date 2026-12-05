// تخزين الداتا في IndexedDB (مساحة أكبر وأسرع من localStorage)
// + نقل تلقائي للداتا القديمة + نسخة احتياطية تلقائية يومية
const DB=(function(){
  const NAME='juanstore',STORE='kv',LEGACY='juanstore.v1';
  let db=null,useLS=false;
  const api={autoList:[]};
  function open(){return new Promise((res,rej)=>{
    if(!window.indexedDB)return rej(new Error('no idb'));
    const r=indexedDB.open(NAME,1);
    r.onupgradeneeded=()=>r.result.createObjectStore(STORE);
    r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);r.onblocked=()=>rej(new Error('blocked'))})}
  function get(k){return new Promise((res,rej)=>{const q=db.transaction(STORE).objectStore(STORE).get(k);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})}
  function put(k,v){return new Promise((res,rej)=>{const t=db.transaction(STORE,'readwrite');t.objectStore(STORE).put(v,k);t.oncomplete=()=>res();t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})}
  function del(k){return new Promise((res,rej)=>{const t=db.transaction(STORE,'readwrite');t.objectStore(STORE).delete(k);t.oncomplete=()=>res();t.onerror=()=>rej(t.error)})}
  function keys(){return new Promise((res,rej)=>{const q=db.transaction(STORE).objectStore(STORE).getAllKeys();q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})}
  function legacy(){try{return JSON.parse(localStorage.getItem(LEGACY)||'null')}catch(e){return null}}
  async function refreshAuto(){try{api.autoList=(await keys()).filter(k=>String(k).startsWith('auto:')).map(k=>k.slice(5)).sort().reverse()}catch(e){}}
  api.ready=(async function(){
    try{
      db=await open();
      let d=await get('data');
      if(!d){const old=legacy();if(old){d=old;await put('data',d)}}   // نقل من النظام القديم (القديم بيفضل زي ما هو كاحتياطي)
      window.__D0=d||null;
      await refreshAuto();
    }catch(e){useLS=true;window.__D0=legacy()}
    try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
  })();
  api.save=function(D){
    if(!useLS){put('data',D).catch(function(){useLS=true;try{localStorage.setItem(LEGACY,JSON.stringify(D))}catch(e){alert('تحذير: مش قادر أحفظ الداتا. اعمل نسخة احتياطية فوراً')}})}
    else{try{localStorage.setItem(LEGACY,JSON.stringify(D))}catch(e){alert('تحذير: مش قادر أحفظ الداتا. اعمل نسخة احتياطية فوراً')}}
  };
  api.setMeta=function(k,v){if(!useLS)put('meta:'+k,v).catch(function(){})};
  api.autoSnap=async function(D){
    if(useLS)return;
    try{
      const day=new Date().toISOString().slice(0,10);
      if(api.autoList.includes(day))return;
      await put('auto:'+day,JSON.parse(JSON.stringify(D)));
      await refreshAuto();
      for(const old of api.autoList.slice(7))await del('auto:'+old);   // نحتفظ بآخر ٧ نسخ
      await refreshAuto();
    }catch(e){}
  };
  api.getAuto=function(d){return useLS?Promise.resolve(null):get('auto:'+d)};
  return api;
})();
