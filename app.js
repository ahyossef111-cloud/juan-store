const KEY='juanstore.v1';
let D=window.__D0||{products:[],customers:[{id:'C0',name:'عميل نقدي',phone:'',note:''}],suppliers:[],purchases:[],sales:[],seq:1};
const save=()=>{DB.save(D)};let UNL=false;const OWN=['home','purch','prod','cust','more'];
const $=s=>document.querySelector(s);const uid=p=>p+(D.seq++);
const n=v=>Number(v)||0;const money=v=>n(v).toLocaleString('ar-EG',{maximumFractionDigits:2});
const today=()=>new Date().toISOString().slice(0,10);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const find=(a,id)=>D[a].find(x=>x.id===id);
const U=p=>(p&&p.unit)||'قطعة';const qf=v=>+(+v).toFixed(3);const qs=v=>qf(v).toLocaleString('ar-EG',{maximumFractionDigits:3});
const ROLL=47;const LOGO=IMGS.logo;const SHOP_PH=CFG.phone,SHOP_AD=CFG.addr;
(function(){D.noSeed=D.noSeed||[];D.cars=D.cars||[];if(!D.products.some(p=>p.gen)&&!D.noSeed.includes('جلد (عربية تانية)'))D.products.push({id:uid('P'),name:'جلد (عربية تانية)',gen:'1',bt:'1',o1:'0',o2:'0',o3:'0',code:'',brand:'جلد',car:'',unit:'متر',cost:'',price:'',open:'0',min:'0'});D.rp=D.rp||{'1':'3800','2':'4800','3':''};if(D.rp['4']===undefined)D.rp['4']='';if(D.rp['5']===undefined)D.rp['5']='';if(!D.products.some(p=>p.name==='شنطة')&&!D.noSeed.includes('شنطة'))D.products.push({id:uid('P'),name:'شنطة',code:'',brand:'',car:'',unit:'قطعة',cost:'',price:'',open:'0',min:'0'});[['سكودا A4',14,3.5],['نيو أوبترا',12,3.5],['نيسان N17',8,3.5],['لانسر بومة',8,3.5],['أوبترا',12,3.5],['نوبيرا',14,3.5],['أفيو',13,3.5],['سبورتاج',14,3.5],['توسان',14,3.5],['هيونداي MD',13,3.5],['كيا سول',14,3.5],['كيا برايد',14,3.5],['كيا سيراتو',14,3.5],['كيا K3',14,3.5],['تويوتا باريس',13,3.75],['تويوتا كورولا',14,3.75],['اسبيرانزا 516',13,3.5],['BMW',14,3.5],['سبيرانزا تيجو',14,3.5],['لانوس',8,3.5]].forEach(c=>{if(!D.products.some(p=>p.name===c[0])&&!D.noSeed.includes(c[0]))D.products.push({id:uid('P'),name:c[0],code:'',brand:'جلد',car:c[0],unit:'متر',bt:'1',o1:'0',o2:'0',type:'',cost:'',price:'',open:'0',min:'0',carM:c[1],doorM:c[2]})});save()})();

const TN={'1':'لفة ١ منفاخ مقاس ١٢','4':'لفة ١ منفاخ مقاس ١٤','2':'لفة ٢ منفاخ عالي','5':'لفة ٢ منفاخ واطي','3':'لفة فيات'};
(function(){if(D.mig3)return;D.products.forEach(p=>{if(p.carM||p.type){p.bt='1';const k=p.type==='اتنين منفاخ'?'o2':'o1';p.o1=p.o1||'0';p.o2=p.o2||'0';p[k]=p.open||'0';p.open='0';const t=k==='o2'?'2':'1';D.purchases.concat(D.sales).forEach(x=>x.lines.forEach(l=>{if(l.pid===p.id&&!l.t)l.t=t}))}});D.mig3=1;save()})();
function clearAll(){D.sales=[];D.sn=0;D.purchases=[];D.customers=[{id:'C0',name:'عميل نقدي',phone:'',note:''}];D.suppliers=[];D.po={};D.cars=[];D.emps=[];D.products.forEach(p=>{p.o1='0';p.o2='0';p.o3='0';p.open='0'})}
(function(){if(D.clean18)return;clearAll();D.clean18=1;save()})();
(function(){if(!D.products.some(p=>p.svc)){D.products.push({id:uid('P'),name:'خدمة إضافية',svc:'1',code:'',brand:'',car:'',unit:'قطعة',cost:'',price:'',open:'0',min:'0'});save()}})();
function resetAll(){if(!confirm('هتمسح كل الفواتير والمدفوعات والمشتريات والعملاء، والمخزون هيبقى صفر. الأصناف والأسعار هتفضل. تكمل؟'))return;if(!confirm('متأكد؟ مفيش رجوع.'))return;clearAll();save();render()}
function pool(t){let b=n((D.po||{})[t]);D.products.forEach(p=>{if(p.bt==='1')b+=n(p['o'+t])});D.purchases.forEach(x=>x.lines.forEach(l=>{if(l.pool===t)b+=n(l.qty);else if(l.t===t){const p=find('products',l.pid);if(p&&p.bt==='1')b+=n(l.qty)}}));D.sales.forEach(x=>x.lines.forEach(l=>{if(l.t===t){const p=find('products',l.pid);if(p&&p.bt==='1')b-=n(l.qty)}}));return qf(b)}
function avgC(t){let q=0,v=0;D.purchases.forEach(x=>x.lines.forEach(l=>{if(l.pool===t){q+=n(l.qty);v+=n(l.qty)*n(l.cost)}}));return q?v/q:0}
const cm=(l,p)=>p&&p.bt==='1'&&l.t?avgC(l.t):n(p&&p.cost);
function stock(p,t){if(p.bt==='1')return t?pool(t):qf(pool('1')+pool('4')+pool('2')+pool('5')+pool('3'));let b=n(p.open);D.purchases.forEach(x=>x.lines.forEach(l=>{if(l.pid===p.id)b+=n(l.qty)}));D.sales.forEach(x=>x.lines.forEach(l=>{if(l.pid===p.id)b-=n(l.qty)}));return qf(b)}
const rolls=s=>qs(Math.floor(qf(s/ROLL)))+' لفة + '+qs(qf(s-Math.floor(qf(s/ROLL))*ROLL))+' م';
const sold=p=>qf(D.sales.reduce((a,x)=>a+x.lines.reduce((b,l)=>b+(l.pid===p.id?n(l.qty):0),0),0));
const la=l=>l.amt!==undefined?n(l.amt):n(l.qty)*n(l.price);
const stotal=s=>s.lines.reduce((a,l)=>a+la(l),0);
const ptotal=s=>s.lines.reduce((a,l)=>a+n(l.qty)*n(l.cost),0);
function owed(c){return D.sales.filter(s=>s.cid===c.id).reduce((a,s)=>a+stotal(s)-n(s.paid),0)}
function owedS(c){return D.purchases.filter(s=>s.sid===c.id).reduce((a,s)=>a+ptotal(s)-n(s.paid),0)}
const tabs=[['home','🏠','الرئيسية'],['sales','🧾','بيع'],['purch','📦','شراء'],['prod','🔧','المخزون'],['cust','👤','العملاء'],['more','⚙️','المزيد']];
let tab=['home','sales','purch','prod','cust','more'].includes((location.hash||'').slice(1))?location.hash.slice(1):'sales',q='';
function nav(){$('#nav').innerHTML=tabs.map(t=>`<button class="${t[0]===tab?'on':''}" onclick="go('${t[0]}')"><b>${t[1]}</b>${t[2]}</button>`).join('')}
function go(t){tab=t;q='';render()}
function modal(h){$('#md').innerHTML=h?`<div class="modal" onclick="if(event.target==this)modal()"><div class="sheet">${h}</div></div>`:''}
function render(){nav();$('#hd').innerHTML='<img src="'+LOGO+'" alt="Juan Store"><span>'+tabs.find(t=>t[0]===tab)[2]+'</span><button onclick="toggleLock()" style="background:none;border:0;font-size:22px;padding:0 4px">'+(UNL?'🔓':'🔒')+'</button>';$('#app').innerHTML=((OWN.includes(tab)&&!UNL)?lockCard():({home,sales,purch,prod,cust,more})[tab]())+'<div class="cr">Design &amp; Dev. by Eng. Ahmed Yossef - 01001457888</div>'}
function lockCard(){return `<div class="card" style="text-align:center"><h3>🔒 للمالك بس</h3><p class="muted">${D.pin?'اكتب الرقم السري':'أول مرة على الجهاز ده: اعمل رقم سري جديد (٤ أرقام على الأقل)'}</p><input id="pinf" type="password" inputmode="numeric" autocomplete="off" style="text-align:center"><button class="btn" onclick="tryPin()">${D.pin?'فتح':'حفظ الرقم'}</button>${D.pin?'<button class="btn s" onclick="forgotPin()">نسيت الرقم السري؟</button><div class="muted" style="font-size:12px">الرقم السري محفوظ على الموبايل ده بس. كل موبايل أو متصفح له رقمه وبياناته.</div>':''}</div>`}
function forgotPin(){modal(`<h3>نسيت الرقم السري</h3><div class="muted">هيتم مسح الرقم السري بس. الفواتير والمخزون والعملاء والفلوس هتفضل زي ما هي.</div><label>اكتب رقم تليفون المحل للتأكيد</label><input id="fp" inputmode="numeric" placeholder="01061905968"><button class="btn r" onclick="doForgot()">امسح الرقم السري</button><button class="btn s" onclick="modal()">إلغاء</button>`)}
function doForgot(){const v=($('#fp').value||'').replace(/\D/g,'');if(v!==CFG.phone.replace(/\D/g,'')&&v!==CFG.phone.replace(/\D/g,'').replace(/^0/,''))return alert('الرقم مش مطابق لرقم المحل');D.pin='';save();UNL=false;render();modal();alert('تم مسح الرقم السري. اعمل رقم جديد دلوقتي.')}
function tryPin(){const v=$('#pinf').value;if(!D.pin){if(v.length<4)return alert('الرقم لازم يكون ٤ أرقام على الأقل');D.pin=v;save();UNL=true}else if(v===D.pin)UNL=true;else return alert('الرقم غلط');render()}
function toggleLock(){if(UNL){UNL=false;if(OWN.includes(tab))tab='sales'}else if(!OWN.includes(tab))tab='home';render()}
function chPin(){const v=prompt('الرقم السري الجديد (٤ أرقام على الأقل)');if(!v)return;if(v.length<4)return alert('قصير');D.pin=v;save();alert('تم')}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&UNL){UNL=false;if(OWN.includes(tab))tab='sales';render()}});
function search(ph){return `<input placeholder="${ph}" value="${esc(q)}" oninput="q=this.value;render();document.querySelector('input').focus()">`}
function home(){
 const sv=D.sales.reduce((a,s)=>a+stotal(s),0),sp=D.sales.reduce((a,s)=>a+n(s.paid),0);
 const inv=D.products.filter(p=>p.bt!=='1').reduce((a,p)=>a+Math.max(0,stock(p))*n(p.cost),0)+['1','4','2','5','3'].reduce((a,t)=>a+Math.max(0,pool(t))*avgC(t),0);const pl=['1','4','2','5','3'].filter(t=>pool(t)<15);
 const pur=D.purchases.reduce((a,s)=>a+ptotal(s),0);
 const low=D.products.filter(p=>p.bt!=='1'&&!p.svc&&stock(p)<=n(p.min));
 const t=D.sales.filter(s=>s.date===today()).reduce((a,s)=>a+stotal(s),0);
 const profit=D.sales.reduce((a,s)=>a+s.lines.reduce((b,l)=>{const p=find('products',l.pid);return b+la(l)-n(l.qty)*cm(l,p)},0),0);
 return bkBanner()+`<div style="background:#000;border-radius:14px;padding:12px;text-align:center;margin-bottom:10px;border:2px solid #c9a227"><img src="${LOGO}" style="width:80%;max-width:340px" alt="جوان ستور"><div style="color:#e8c766;font-weight:700;margin-top:4px"><span dir="ltr" style="unicode-bidi:isolate">${SHOP_PH}</span></div><div style="font-size:12px;color:#ddd">${SHOP_AD}</div></div><div class="grid"><div class="stat"><small>مبيعات النهارده</small><div>${money(t)}</div></div><div class="stat"><small>إجمالي المبيعات</small><div>${money(sv)}</div></div>
 <div class="stat"><small>ديون العملاء</small><div>${money(sv-sp)}</div></div><div class="stat"><small>قيمة المخزون</small><div>${money(inv)}</div></div>
 <div class="stat"><small>إجمالي المشتريات</small><div>${money(pur)}</div></div><div class="stat"><small>الربح التقريبي</small><div>${money(profit)}</div></div></div>
 <div class="card"><b>المقبوض حسب طريقة الدفع</b>${PM.map(m=>`<div class="row"><span>${m}</span><span>${money(D.sales.reduce((a,x)=>a+(x.pays||[]).filter(p=>p.m===m).reduce((b,p)=>b+n(p.amt),0),0))}</span></div>`).join('')}</div><h3>أصناف قربت تخلص (${low.length+pl.length})</h3>${pl.map(t=>`<div class="card row"><span>${TN[t]}</span><span class="tag ${pool(t)<=0?'d':'w'}">${qs(pool(t))} م</span></div>`).join('')}${low.map(p=>`<div class="card row"><span>${esc(p.name)}</span><span class="tag ${stock(p)<=0?'d':'w'}">${qs(stock(p))} ${U(p)}</span></div>`).join('')||'<div class="muted card">مفيش</div>'}`}
function lineEditor(id,list,priceKey){return `<div id="${id}"></div><button class="btn s" onclick="addLine('${id}','${priceKey}')">+ صنف</button>`}
function editPool(){modal(`<h3>رصيد الجلد (بالمتر)</h3>${['1','4','2','5','3'].map(t=>`<label>${TN[t]}: دلوقتي ${qs(pool(t))} م. اكتب الرصيد الصح</label><input id="pl_${t}" type="number" step="any" inputmode="decimal" value="${pool(t)}">`).join('')}<div class="muted">اللفة = ${ROLL} م. مثلا ٢ لفة = ${2*ROLL}</div><button class="btn" onclick="savePool()">حفظ</button><button class="btn s" onclick="modal()">إلغاء</button>`)}
function savePool(){D.po=D.po||{};['1','4','2','5','3'].forEach(t=>{const want=n($('#pl_'+t).value);D.po[t]=n(D.po[t])+qf(want-pool(t))});save();modal();render()}
function cname(l){const p=find('products',l.pid)||{};return ((p.gen||p.svc)&&l.car)?l.car:(p.name||'')}
function cqty(l){const p=find('products',l.pid)||{};return l.lab?l.lab:(U(p)==='متر'?'١':qs(l.qty)+' '+U(p))}
function lname(l){const p=find('products',l.pid)||{};return (p.name||'')+(l.t?' - '+TN[l.t]:'')+(l.lab?' ('+l.lab+')':'')}
function addLine(id,pk,pid='',qty='',price=''){
 const d=document.createElement('div');d.className='card';d.dataset.line=1;d.dataset.lab='';
 d.innerHTML=`<select onchange="pick(this,'${pk}')"><option value="">اختار الصنف</option>${D.products.map(p=>`<option value="${p.id}" ${p.id===pid?'selected':''}>${esc(p.code?p.code+' - ':'')}${esc(p.name)}${p.bt==='1'||!UNL?'':' ('+qs(stock(p))+' '+U(p)+')'}</option>`).join('')}</select>
 <label>نوع العربية</label><input class="lcar" list="carlist" placeholder="اختار أو اكتب اسم العربية" oninput="carIn(this)" onchange="carCh(this)"><div class="ltw"></div><div class="lb"></div>
 <div class="grid"><div><label class="lqL">عدد الأمتار</label><b class="lu" style="display:none">${esc(U(find('products',pid)))}</b><input type="number" step="any" inputmode="decimal" value="${qty}" class="lq" ></div><div><label>الإجمالي (اكتبه)</label><input type="number" step="any" inputmode="decimal" value="${price}" class="la"></div></div><div class="lbw"></div>
 <label>الكمية في فاتورة العميل (اكتبها: ١ باب / ٢ باب)</label><input class="lql" placeholder="مثال: ٢ باب">
 <div class="lsum tag"></div> <button class="btn sm r" onclick="this.parentNode.remove();recalc()">حذف</button>`;$('#'+id).appendChild(d);if(pid)quick(d.querySelector('select'))}
function pick(sel,pk){const p=find('products',sel.value),c=sel.parentNode;const ci=c.querySelector('.lcar');if(ci&&p&&p.bt==='1'&&!p.gen)ci.value=p.name;if(p){c.querySelector('.lu').textContent=U(p);const L=c.querySelector('.lqL');if(L)L.textContent=p.bt==='1'?'عدد الأمتار':'العدد ('+U(p)+')'}quick(sel);recalc()}
function qbtn(l,m,pr){return `<button class="btn s sm" onclick="setQ(this,${m},${pr},'${l}')">${l}</button>`}
function quick(sel){const p=find('products',sel.value),b=sel.parentNode.querySelector('.lb');if(!b)return;const w=sel.parentNode.querySelector('.ltw');if(w)w.innerHTML=p&&p.bt==='1'?'<label>نوع الجلد (اكتبه)</label><input class="lt" list="ltlist" placeholder="مثال: لفة ١ منفاخ مقاس ١٤" oninput="ltHint(this)"><div class="muted lth" style="font-size:12px"></div>':'';const bw=sel.parentNode.querySelector('.lbw');if(bw)bw.innerHTML=p&&p.bt==='1'?'<div class="grid"><div><label>الشنطة</label><select class="lbag"><option value="">لا</option><option value="1">نعم</option></select></div><div><label>سعر الشنطة (اكتبه)</label><input class="lbp" type="number" step="any" inputmode="decimal"></div></div>':'';
 if(p&&p.bt==='1'){const dm=n(p.doorM)||3.5,cmv=n(p.carM)||14;const dp=n(p.priceDoor),cp=n(p.priceCar);
  b.innerHTML=`<button class="btn s sm" onclick="svcQ(this)">خدمة إضافية</button>`}
 else b.innerHTML=p&&U(p)==='متر'?qbtn('لفة',ROLL,n(p.price)):''}
function carIn(inp){const v=inp.value.trim(),c=inp.closest('[data-line]'),sel=c.querySelector('select');const p=D.products.find(x=>x.bt==='1'&&!x.gen&&x.name===v);if(p&&sel.value!==p.id){sel.value=p.id;pick(sel,'price')}}
function carCh(inp){const v=inp.value.trim();if(!v)return;const c=inp.closest('[data-line]'),sel=c.querySelector('select');if(D.products.some(x=>x.bt==='1'&&!x.gen&&x.name===v))return;const g=D.products.find(x=>x.gen);if(!g)return;sel.value=g.id;pick(sel,'price');inp.value=v;D.cars=D.cars||[];if(!D.cars.includes(v)){D.cars.push(v);save()}}
function recalc(){let t=0;document.querySelectorAll('#sl [data-line]').forEach(d=>{const q=n(d.querySelector('.lq').value),a=n(d.querySelector('.la').value),mt=U(find('products',d.querySelector('select').value))==='متر';t+=a;const lab=d.querySelector('.lql').value.trim();d.querySelector('.lsum').textContent=(q||a)?((lab?lab+' = ':'')+(q?qs(q)+(mt?' م':' قطعة')+' = ':'')+money(a)+(mt&&a&&q?' (المتر '+money(a/q)+')':'')):''});const e=document.querySelector('#stot');if(e){const pv=document.querySelector('#sp').value;const paid=pv===''?t:n(pv);e.innerHTML='الإجمالي: <b>'+money(t)+'</b> — المدفوع '+money(paid)+' — الباقي '+money(t-paid)}}
function bagQ(btn){let p=D.products.find(x=>x.name==='شنطة');if(!p){p={id:uid('P'),name:'شنطة',code:'',brand:'',car:'',unit:'قطعة',cost:'',price:'',open:'0',min:'0'};D.products.push(p);save()}addLine('sl','price',p.id,1);{const q=document.querySelectorAll('#sl .lql');q[q.length-1].value='١ شنطة'}recalc();const ls=document.querySelectorAll('#sl .la');ls[ls.length-1].focus()}
function svcQ(btn){const p=D.products.find(x=>x.svc);if(!p)return;const nm=prompt('اكتب الخدمة (مثال: تلميع، تركيب إضافي)')||'خدمة إضافية';addLine('sl','price',p.id,1);const c=document.querySelectorAll('#sl [data-line]');const d=c[c.length-1];d.querySelector('.lcar').value=nm;d.querySelector('.lql').value='١ خدمة';recalc();const ls=document.querySelectorAll('#sl .la');ls[ls.length-1].focus()}
function setQ(btn,v,pr,lab){const c=btn.closest('[data-line]');c.querySelector('.lq').value=v;if(n(pr)>0)c.querySelector('.la').value=+(+pr).toFixed(2);c.querySelector('.lql').value=lab||'';recalc()}
function readLines(id){return [...document.querySelectorAll('#'+id+' [data-line]')].map(d=>({pid:d.querySelector('select').value,t:ltKey((d.querySelector('.lt')||{}).value),lt:((d.querySelector('.lt')||{}).value||'').trim(),bagOn:((d.querySelector('.lbag')||{}).value)==='1',bagAmt:n((d.querySelector('.lbp')||{}).value),qty:n(d.querySelector('.lq').value),lab:(d.querySelector('.lql').value||'').trim(),car:((d.querySelector('.lcar')||{}).value||'').trim(),amt:n(d.querySelector('.la').value),price:n(d.querySelector('.la').value)/(n(d.querySelector('.lq').value)||1),cost:0})).filter(l=>l.pid&&(l.qty>0||l.amt>0)).flatMap(l=>l.bagOn?[l,{pid:bagP().id,t:'',lt:'',bagOn:false,bagAmt:0,qty:1,lab:'شنطة',car:l.car,amt:l.bagAmt,price:l.bagAmt,cost:0}]:[l])}
function profitOf(s){return s.lines.reduce((b,l)=>b+la(l)-n(l.qty)*cm(l,find('products',l.pid)),0)}
function sales(){
 return `<button class="btn" onclick="newSale()">+ فاتورة بيع جديدة</button>${search('دور برقم الفاتورة أو اسم العميل')}`+
 D.sales.slice().reverse().filter(s=>!q||(s.no+(find('customers',s.cid)||{}).name).includes(q)).map(s=>{const c=find('customers',s.cid)||{};const r=stotal(s)-n(s.paid);
 return `<div class="card" onclick="showInv('${s.id}')"><div class="row"><b>#${s.no} — ${esc(c.name)}</b><span>${money(stotal(s))}</span></div><div class="row muted"><span>${s.date}${UNL?' • ربح '+money(profitOf(s)):''}</span>${r>0?`<span class="tag d">باقي ${money(r)}</span>`:'<span class="tag">مدفوعة</span>'}</div></div>`}).join('')}
function newSaleFull(){
 modal(`<h3>فاتورة بيع</h3><label>الموظف</label><input id="se" list="emplist" value="" autocomplete="off" placeholder="اكتب اسم الموظف"><datalist id="emplist">${(D.emps||[]).map(e=>`<option value="${esc(e)}">`).join('')}</datalist><label>العميل</label><select id="sc">${D.customers.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select>
 <datalist id="carlist">${D.products.filter(p=>p.bt==='1'&&!p.gen).map(p=>`<option value="${esc(p.name)}">`).join('')}${(D.cars||[]).map(c=>`<option value="${esc(c)}">`).join('')}</datalist><button class="btn s" onclick="addCustQ()">+ عميل جديد</button><div id="sl" oninput="recalc()"></div><button class="btn s" onclick="addLine('sl','price')">+ صنف تاني</button><div class="card" id="stot"></div><label>المدفوع (فاضي = دفع كله)</label><input id="sp" type="number" inputmode="decimal" oninput="recalc()"><label>طريقة الدفع</label><select id="spm">${PM.map(m=>`<option>${m}</option>`).join('')}</select>
 <button class="btn" onclick="saveSale()">حفظ الفاتورة</button><button class="btn s" onclick="modal()">إلغاء</button>`);addLine('sl','price')}
function addCustQ(){const nm=prompt('اسم العميل');if(!nm)return;const c={id:uid('C'),name:nm,phone:prompt('التليفون (اختياري)')||''};D.customers.push(c);save();$('#sc').innerHTML+=`<option value="${c.id}">${esc(nm)}</option>`;$('#sc').value=c.id}
function saveSale(){const lines=readLines('sl');if(!lines.length)return alert('ضيف صنف');for(const l of lines){const p=find('products',l.pid);if(p&&p.bt==='1'&&!l.t&&!confirm('نوع الجلد في «'+p.name+'» مش مطابق لأي لفة، فمش هيتخصم من اللفات. تكمل؟'))return}if(lines.some(l=>!l.amt)&&!confirm('فيه صنف سعره فاضي. تكمل؟'))return;
 for(const l of lines){const p=find('products',l.pid);const sk=p.bt==='1'?stock(p,l.t):stock(p);if(!p.svc&&sk<l.qty&&!confirm(UNL?'الكمية أكتر من المخزون ('+sk+') للصنف '+p.name+(l.t?' '+TN[l.t]:'')+' ('+U(p)+'). كمل؟':'الكمية أكتر من المخزون المسجل. كمل؟'))return}
 const emp=$('#se').value.trim();if(emp){D.emps=D.emps||[];if(!D.emps.includes(emp))D.emps.push(emp)}const s={id:uid('S'),no:(D.sn=Math.max(n(D.sn),...D.sales.map(x=>n(x.no)))+1),date:today(),cid:$('#sc').value,emp:emp,lines:lines.map(l=>({pid:l.pid,t:l.t,lt:l.lt,lab:l.lab,car:l.car,qty:l.qty,price:l.price,amt:l.amt}))};
  bagAuto(s);
 const pv=$('#sp').value;s.paid=pv===''?stotal(s):n(pv);s.pays=s.paid>0?[{d:today(),amt:s.paid,m:$('#spm').value}]:[];D.sales.push(s);save();modal();render();showInv(s.id)}
const IMG_H=IMGS.h,IMG_F=IMGS.f,IMG_B=IMGS.b;
function invModel(s){const L=s.lines.map(l=>({l,p:find('products',l.pid)||{}}));const bag=L.filter(x=>x.p.name==='شنطة'),door=L.filter(x=>x.p.bt==='1'),ext=L.filter(x=>x.p.name!=='شنطة'&&x.p.bt!=='1');
 const sum=a=>a.reduce((t,x)=>t+la(x.l),0);const cars=[...new Set(door.map(x=>cname(x.l)).filter(Boolean))];
 const pays=(s.pays&&s.pays.length)?s.pays.map(p=>p.m+' '+money(p.amt)).join(' + '):(n(s.paid)?money(s.paid):'');
 return {cars:cars.join(' + '),doorLab:door.map(x=>x.l.lab||'').filter(Boolean).join(' + '),hasDoor:door.length>0,doorAmt:sum(door),hasBag:bag.length>0,bagAmt:sum(bag),extNames:ext.map(x=>cname(x.l)).join('، '),extAmt:sum(ext),hasExt:ext.length>0,pays,total:stotal(s),rem:stotal(s)-n(s.paid)}}
function invRows(m){const R=[];let k=0;
  if(m.hasDoor)R.push({no:String(++k),name:'جوان الأبواب',door:m.doorLab||'',bag:'',price:m.doorAmt,small:0});
  if(m.hasBag)R.push({no:String(++k),name:'الشنطة',door:'',bag:'نعم',price:m.bagAmt,small:0});
  else if(m.hasDoor)R.push({no:String(++k),name:'الشنطة',door:'',bag:'—',price:'',small:0});
  if(m.hasExt)R.push({no:String(++k),name:m.extNames,door:'',bag:'',price:m.extAmt,small:1});
  while(R.length<2)R.push({no:String(R.length+1),name:'خدمات إضافية',door:'',bag:'',price:'',small:0});
  return R}
function invHTML(s,c){const m=invModel(s),A=v=>money(v);
 return `<div class="iv"><img src="${IMG_H}" alt="جوان ستور">
<div class="top"><div class="pill">فاتورة تركيب</div><div class="no">رقم الفاتورة: <b>${s.no}</b><br>التاريخ: <b>${s.date}</b></div></div>
<div class="inf"><div class="r"><small>اسم العميل :</small><b>${esc(c.name)}</b></div><div><small>نوع السيارة :</small><b>${esc(m.cars)}</b></div><div class="r"><small>رقم الهاتف :</small><b class="ph" dir="ltr" style="unicode-bidi:isolate;text-align:right">${esc(c.phone||'')}</b></div><div><small>الموظف :</small><b>${esc(s.emp||'')}</b></div></div>
<table><tr><th style="width:24px">م</th><th style="width:38%">البيان</th><th>كام باب</th><th>الشنطة</th><th>السعر (ج.م)</th></tr>
${invRows(m).map(r=>`<tr><td>${r.no}</td><td${r.small?' style="font-size:11px"':''}>${esc(r.name)}</td><td>${esc(r.door)}</td><td>${esc(r.bag)}</td><td>${r.price===''?'':A(r.price)}</td></tr>`).join('')}</table>
<div class="tt"><div class="t"><span>الإجمالي :</span><b>${A(m.total)} ج.م</b></div><div class="p"><span>طريقة الدفع :</span><b>${esc(m.pays)}</b></div></div>
${m.rem>0.001?`<div class="rem">المتبقي: <b>${A(m.rem)} ج.م</b></div>`:''}
<img src="${IMG_F}" style="margin-top:6px" alt=""><div class="ph2"><span dir="ltr" style="unicode-bidi:isolate">${SHOP_PH}</span></div><img src="${IMG_B}" style="margin-top:6px" alt=""><div class="cr">Design &amp; Dev. by Eng. Ahmed Yossef - 01001457888</div></div>`}

function waNum(p){let d=String(p||'').replace(/[٠-٩]/g,x=>'٠١٢٣٤٥٦٧٨٩'.indexOf(x)).replace(/[۰-۹]/g,x=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(x)).replace(/\D/g,'');if(!d)return '';if(d.startsWith('00'))d=d.slice(2);else if(d.startsWith('0'))d='20'+d.slice(1);else if(/^1[0125]\d{8}$/.test(d))d='20'+d;return d}
const ldImg=u=>new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=u});
async function invCanvas(s,c){const m=invModel(s),A=v=>money(v)+'';const rows=invRows(m).map(r=>[r.no,r.name,r.door,r.bag,r.price===''?'':A(r.price),r.small]),NR=rows.length;const [h,f,b]=await Promise.all([ldImg(IMG_H),ldImg(IMG_F),ldImg(IMG_B)]);
 const W=440,hh=W*h.height/h.width,fh=W*f.height/f.width,bh=W*b.height/b.width;const H=Math.ceil(hh+3+36+10+84+10+30+NR*38+10+44+(m.rem>0.001?22:6)+6+fh+6+34+6+bh+22);
 const cv=document.createElement('canvas');cv.width=W*2;cv.height=H*2;const x=cv.getContext('2d');x.scale(2,2);x.fillStyle='#fff';x.fillRect(0,0,W,H);
 const FN='"Noto Sans Arabic","Segoe UI",Tahoma,Arial,sans-serif';
 const T=(t,px,y,al,font,col,dir)=>{x.direction=dir||'rtl';x.textAlign=al;x.textBaseline='middle';x.font=font;x.fillStyle=col;x.fillText(String(t),px,y)};
 const RR=(px,py,w,hh2,r)=>{x.beginPath();x.moveTo(px+r,py);x.arcTo(px+w,py,px+w,py+hh2,r);x.arcTo(px+w,py+hh2,px,py+hh2,r);x.arcTo(px,py+hh2,px,py,r);x.arcTo(px,py,px+w,py,r);x.closePath()};
 let y=0;x.drawImage(h,0,0,W,hh);y=hh-3;
 // pill
 const g=x.createLinearGradient(0,y,0,y+36);g.addColorStop(0,'#e0343c');g.addColorStop(1,'#b9161f');x.save();x.shadowColor='#0003';x.shadowBlur=4;x.shadowOffsetY=2;RR(W-14-158,y,158,36,18);x.fillStyle=g;x.fill();x.restore();
 T('فاتورة تركيب',W-14-79,y+19,'center','800 19px '+FN,'#fff');
 const hline=(lab,val,yy,ltr)=>{x.font='600 12px '+FN;const lw=x.measureText(lab).width;T(lab,215,yy,'right','600 12px '+FN,'#555');const ex=215-lw-6;x.font='bold 14px '+FN;const vw=x.measureText(String(val)).width;T(val,ex-2,yy,'right','bold 14px '+FN,'#1b1f3a',ltr?'ltr':'rtl');x.fillStyle='#999';x.fillRect(ex-2-vw-4,yy+9,vw+6,1)};
 hline('رقم الفاتورة:',s.no,y+10,1);hline('التاريخ:',s.date,y+30,1);
 y+=36+10;
 // info box
 RR(12,y,416,84,16);x.lineWidth=1.3;x.strokeStyle='#7f86a8';x.stroke();x.beginPath();x.moveTo(220,y+10);x.lineTo(220,y+74);x.stroke();
 const cell=(lab,val,xr,xl,yy,ltr)=>{x.font='600 13px '+FN;const lw=x.measureText(lab).width;T(lab,xr,yy,'right','600 13px '+FN,'#555');const ex=xr-lw-6;T(val,ex-2,yy,'right','800 13px '+FN,'#1b1f3a',ltr?'ltr':'rtl');x.fillStyle='#999';x.fillRect(xl,yy+11,ex-xl,1)};
 cell('اسم العميل :',c.name||'',414,232,y+26,0);cell('نوع السيارة :',m.cars||'',206,26,y+26,0);cell('رقم الهاتف :',c.phone||'',414,232,y+58,1);cell('الموظف :',s.emp||'',206,26,y+58,0);
 y+=84+10;
 // table
 const tx=12,tw=416,cw=[24,158,78,78,78];const cols=[];let cx=tx+tw;cw.forEach(w=>{cols.push([cx-w,w]);cx-=w});
 x.save();RR(tx,y,tw,30+NR*38,12);x.clip();x.fillStyle='#2a3b7f';x.fillRect(tx,y,tw,30);x.fillStyle='#f1f2fa';x.fillRect(cols[0][0],y+30,cols[0][1],NR*38);
 x.strokeStyle='#9aa0be';x.lineWidth=1;for(let r=0;r<NR;r++){x.beginPath();x.moveTo(tx,y+30+r*38);x.lineTo(tx+tw,y+30+r*38);x.stroke()}
 for(let k=1;k<5;k++){x.beginPath();x.moveTo(cols[k][0]+cols[k][1],y+30);x.lineTo(cols[k][0]+cols[k][1],y+30+NR*38);x.stroke()}x.restore();
 RR(tx,y,tw,30+NR*38,12);x.lineWidth=1.3;x.strokeStyle='#2a3b7f';x.stroke();
 ['م','البيان','كام باب','الشنطة','السعر (ج.م)'].forEach((t,k)=>T(t,cols[k][0]+cols[k][1]/2,y+15,'center','700 12px '+FN,'#fff'));
 rows.forEach((r,i)=>{const ry=y+30+i*38+19;r.slice(0,5).forEach((t,k)=>{if(k===1)T(t,cols[1][0]+cols[1][1]-8,ry,'right',(r[5]?'700 11px ':'700 12.5px ')+FN,'#1b1f3a');else T(t,cols[k][0]+cols[k][1]/2,ry,'center','800 12.5px '+FN,'#1b1f3a')})});
 y+=30+NR*38+10;
 // totals
 RR(W-12-176,y,176,44,22);x.lineWidth=1.3;x.strokeStyle='#7f86a8';x.stroke();RR(12,y,416-176-10,44,22);x.stroke();
 T('الإجمالي :',W-12-14,y+22,'right','700 14px '+FN,'#1b1f3a');T(A(m.total)+' ج.م',W-12-95,y+22,'right','900 16px '+FN,'#b9161f');x.fillStyle='#999';x.fillRect(W-12-176+16,y+33,70,1);
 T('طريقة الدفع :',12+230-14,y+22,'right','700 13px '+FN,'#1b1f3a');T(m.pays||'',12+230-100,y+22,'right','800 12.5px '+FN,'#1b1f3a');x.fillStyle='#999';x.fillRect(26,y+33,100,1);
 y+=44;
 if(m.rem>0.001){T('المتبقي:',W-16,y+14,'right','700 12px '+FN,'#555');x.font='700 12px '+FN;const lw=x.measureText('المتبقي:').width;T(A(m.rem)+' ج.م',W-16-lw-4,y+14,'right','800 12px '+FN,'#b9161f');y+=22}else y+=6;
 y+=6;x.drawImage(f,0,y,W,fh);y+=fh+6;
 T(SHOP_PH,W/2,y+17,'center','900 20px '+FN,'#2a3b7f','ltr');y+=34+6;
 x.drawImage(b,0,y,W,bh);y+=bh;
 T('Design & Dev. by Eng. Ahmed Yossef - 01001457888',12,y+11,'left','11px Arial,Helvetica,sans-serif','#3d4a63','ltr');
 return cv}
function pdfFromCanvas(cv){const du=cv.toDataURL('image/jpeg',0.92).split(',')[1],bin=atob(du),img=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)img[i]=bin.charCodeAt(i);
 const PW=595,PH=842,mg=40,iw=PW-2*mg;let ih=iw*cv.height/cv.width,sc=1;if(ih>PH-2*mg){sc=(PH-2*mg)/ih;ih=PH-2*mg}const w2=iw*sc;const ox=(PW-w2)/2,oy=PH-mg-ih;
 const enc=t=>new TextEncoder().encode(t);const parts=[];const offs=[];let len=0;const push=u=>{parts.push(u);len+=u.length};
 push(enc('%PDF-1.4\n'));const obj=(n,body)=>{offs[n]=len;push(enc(n+' 0 obj\n'));push(typeof body==='string'?enc(body):body);push(enc('\nendobj\n'))};
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
 obj(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+PW+' '+PH+'] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>');
 const cs='q '+w2.toFixed(2)+' 0 0 '+ih.toFixed(2)+' '+ox.toFixed(2)+' '+oy.toFixed(2)+' cm /Im0 Do Q';obj(4,'<< /Length '+cs.length+' >>\nstream\n'+cs+'\nendstream');
 offs[5]=len;push(enc('5 0 obj\n<< /Type /XObject /Subtype /Image /Width '+cv.width+' /Height '+cv.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+img.length+' >>\nstream\n'));push(img);push(enc('\nendstream\nendobj\n'));
 const xr=len;let xt='xref\n0 6\n0000000000 65535 f \n';for(let i=1;i<=5;i++)xt+=String(offs[i]).padStart(10,'0')+' 00000 n \n';push(enc(xt+'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xr+'\n%%EOF'));
 return new Blob(parts,{type:'application/pdf'})}
async function expInv(id,kind){const s=find('sales',id),c=find('customers',s.cid)||{};try{const cv=await invCanvas(s,c);const nm='invoice-'+s.no+(kind==='pdf'?'.pdf':'.png');
  const blob=kind==='pdf'?pdfFromCanvas(cv):await new Promise(r=>cv.toBlob(r,'image/png'));window.LASTEXP={kind,size:blob.size,name:nm};
  const file=new File([blob],nm,{type:blob.type});
  if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:'فاتورة جوان ستور #'+s.no});return}catch(e){if(e&&e.name==='AbortError')return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=nm;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)}catch(e){alert('حصلت مشكلة في الحفظ. جرب زر الطباعة')}}
function showInv(id){const s=find('sales',id),c=find('customers',s.cid)||{};
 modal(invHTML(s,c)+`<div class="noprint"><button class="btn" onclick="shareInv('${s.id}')">إرسال واتساب</button><button class="btn s" onclick="expInv('${s.id}','pdf')">حفظ / مشاركة PDF</button><button class="btn s" onclick="expInv('${s.id}','png')">حفظ كصورة</button><button class="btn s" onclick="print()">طباعة</button>
 <button class="btn s" onclick="payMore('${s.id}')">تسجيل دفعة</button><button class="btn r" onclick="delSale('${s.id}')">حذف الفاتورة</button><button class="btn s" onclick="modal()">إغلاق</button></div>`)}
function shareInv(id){const s=find('sales',id),c=find('customers',s.cid)||{},m=invModel(s);
 const t=`*جوان ستور - فاتورة تركيب*\nرقم الفاتورة: ${s.no}\nالتاريخ: ${s.date}\n`+(c.name?'العميل: '+c.name+'\n':'')+(c.phone?'الهاتف: '+c.phone+'\n':'')+(m.cars?'السيارة: '+m.cars+'\n':'')+(s.emp?'الموظف: '+s.emp+'\n':'')+'\n'
 +(m.hasDoor?'جوان الأبواب'+(m.doorLab?' ('+m.doorLab+')':'')+' = '+money(m.doorAmt)+' ج.م\n':'')+(m.hasBag?'الشنطة = '+money(m.bagAmt)+' ج.م\n':(m.hasDoor?'الشنطة: —\n':''))+(m.hasExt?m.extNames+' = '+money(m.extAmt)+' ج.م\n':'')
 +`\nالإجمالي: ${money(m.total)} ج.م\nطريقة الدفع: ${m.pays||'-'}`+(m.rem>0.001?`\nالمتبقي: ${money(m.rem)} ج.م`:'')+`\n\n${SHOP_PH}\nمنيا القمح - بجوار هايبر الماسة أمام مصلى العيد`;
 open('https://wa.me/'+waNum(c.phone)+'?text='+encodeURIComponent(t))}
function payForm(kind,id,rem){modal(`<h3>تسجيل دفعة</h3><div class="muted">الباقي: ${money(rem)}</div><label>المبلغ</label><input id="pa" type="number" inputmode="decimal" value="${rem}"><label>طريقة الدفع</label><select id="pm">${PM.map(m=>`<option>${m}</option>`).join('')}</select><button class="btn" onclick="doPay('${kind}','${id}')">حفظ</button><button class="btn s" onclick="modal()">إلغاء</button>`)}
function payMore(id){const s=find('sales',id);payForm('s',id,stotal(s)-n(s.paid))}
function doPay(kind,id){const v=n($('#pa').value),m=$('#pm').value;if(v<=0)return alert('اكتب المبلغ');let list=kind==='s'?[find('sales',id)]:D.sales.filter(x=>x.cid===id);const rem=list.reduce((a,x)=>a+Math.max(0,stotal(x)-n(x.paid)),0);if(v>rem+0.001)return alert('المبلغ أكبر من الباقي');let r=v;list.forEach(x=>{const o=stotal(x)-n(x.paid);if(r>0&&o>0){const k=Math.min(o,r);x.paid=n(x.paid)+k;x.pays=x.pays||[];x.pays.push({d:today(),amt:k,m});r-=k}});save();modal();if(kind==='s')showInv(id);else custView(id);render()}
function delSale(id){if(!confirm('تحذف الفاتورة؟ المخزون هيرجع.'))return;D.sales=D.sales.filter(s=>s.id!==id);save();modal();render()}
function purch(){
 return `<button class="btn" onclick="newPurch()">+ فاتورة شراء جديدة</button>`+D.purchases.slice().reverse().map(s=>{const c=find('suppliers',s.sid)||{name:'—'};return `<div class="card" onclick="delPurch('${s.id}')"><div class="row"><b>${esc(c.name)}</b><span>${money(ptotal(s))}</span></div><div class="muted">${s.date} — ${s.lines.map(l=>l.pool?qs(l.qty/ROLL)+' '+TN[l.pool]:((find('products',l.pid)||{}).name||'')+' ×'+qs(l.qty)).join('، ')}</div><div class="muted">مدفوع ${money(s.paid)} — باقي للمورد ${money(ptotal(s)-n(s.paid))}</div></div>`}).join('')+'<div class="muted">اضغط على فاتورة شراء لحذفها</div>'}
function newPurch(){modal(`<h3>فاتورة شراء</h3><label>اسم البائع / المورد</label><input id="ps" list="suplist" value="" autocomplete="off" placeholder="اكتب الاسم"><datalist id="suplist">${D.suppliers.map(c=>`<option value="${esc(c.name)}">`).join('')}</datalist>
 <div id="pl"></div><button class="btn s" onclick="addPLine()">+ صنف</button><label>المدفوع</label><input id="pp" type="number" inputmode="decimal" placeholder="فاضي = مدفوع كله">
 <button class="btn" onclick="savePurch()">حفظ</button><button class="btn s" onclick="modal()">إلغاء</button>`);addPLine()}
const PM=['كاش','انستا','محفظة'];
const KINDS=[['1','لفة ١ منفاخ مقاس ١٢'],['4','لفة ١ منفاخ مقاس ١٤'],['2','لفة ٢ منفاخ عالي'],['5','لفة ٢ منفاخ واطي'],['3','لفة فيات'],['b','قطعة شنطة'],['x','صنف تاني (قطع غيار)']];
function pBody(d,k){const roll='12345'.includes(k);let h='';
 if(roll)h=`<div class="grid"><div><label>عدد اللفات (كل لفة ${ROLL} م)</label><input type="number" step="any" inputmode="decimal" value="1" class="pq"></div><div><label>سعر اللفة</label><input type="number" step="any" inputmode="decimal" class="pp" value="${esc(D.rp[k]||'')}"></div></div><div class="muted">هتتضاف للمخزون: ${TN[k]}</div>`;
 else{const ps=D.products.filter(p=>p.bt!=='1'&&!p.svc);const sel=k==='b'?(ps.find(p=>p.name.includes('شنطة'))||{}).id:'';h=`<select class="ps" onchange="pPick(this)"><option value="">اختار الصنف</option>${ps.map(p=>`<option value="${p.id}" ${p.id===sel?'selected':''}>${esc(p.name)} (${qs(stock(p))} ${U(p)})</option>`).join('')}</select><div class="grid"><div><label>الكمية</label><input type="number" step="any" inputmode="decimal" value="1" class="pq"></div><div><label>سعر الشراء للوحدة</label><input type="number" step="any" inputmode="decimal" class="pp" value="${sel?esc((find('products',sel)||{}).cost||''):''}"></div></div>`}
 d.querySelector('.pb').innerHTML=h}
function pPick(sel){const p=find('products',sel.value);if(p)sel.parentNode.querySelector('.pp').value=p.cost||''}
function addPLine(){const d=document.createElement('div');d.className='card';d.dataset.pline=1;
 d.innerHTML=`<label>بتشتري إيه؟</label><select class="pk" onchange="pBody(this.parentNode,this.value)">${KINDS.map(k=>`<option value="${k[0]}">${k[1]}</option>`).join('')}</select><div class="pb"></div><button class="btn sm r" onclick="this.parentNode.remove()">حذف</button>`;
 $('#pl').appendChild(d);pBody(d,'1')}
function readP(id){return [...document.querySelectorAll('#'+id+' [data-pline]')].map(d=>{const k=d.querySelector('.pk').value,q=n(d.querySelector('.pq').value),pr=n(d.querySelector('.pp').value);
 if('12345'.includes(k))return {pool:k,pid:'',qty:q*ROLL,cost:pr/ROLL};return {pid:(d.querySelector('.ps')||{}).value||'',qty:q,cost:pr}}).filter(l=>l.qty>0&&(l.pool||l.pid))}
function addSupplier(){const nm=prompt('اسم المورد');if(!nm)return;const s={id:uid('V'),name:nm,phone:prompt('تليفون (اختياري)')||''};D.suppliers.push(s);save();$('#ps').innerHTML+=`<option value="${s.id}" selected>${esc(nm)}</option>`;$('#ps').value=s.id}
function savePurch(){const lines=readP('pl');lines.forEach(l=>{if(l.pool&&l.cost)D.rp[l.pool]=String(Math.round(l.cost*ROLL*100)/100)});if(!lines.length)return alert('ضيف صنف');
 const nm=$('#ps').value.trim();let sp=nm?D.suppliers.find(x=>x.name===nm):null;if(nm&&!sp){sp={id:uid('V'),name:nm,phone:''};D.suppliers.push(sp)}const s={id:uid('B'),date:today(),sid:sp?sp.id:'',lines};const pv=$('#pp').value;s.paid=pv===''?ptotal(s):n(pv);
 lines.forEach(l=>{const p=find('products',l.pid);if(p&&l.cost)p.cost=l.cost});D.purchases.push(s);save();modal();render()}
function delPurch(id){if(!confirm('تحذف فاتورة الشراء؟ المخزون هينقص.'))return;D.purchases=D.purchases.filter(s=>s.id!==id);save();render()}
function bagP(){let p=D.products.find(x=>x.name==='شنطة');if(!p){p={id:uid('P'),name:'شنطة',code:'',brand:'',car:'',unit:'قطعة',cost:'',price:'',open:'0',min:'0'};D.products.push(p);save()}return p}
function prod(){const bp=bagP();
 return `<div class="muted card">المخزون عندك. دوس على أي صنف تضيف أو تسحب منه.</div>`+['1','4','2','5','3'].map(t=>`<div class="card" onclick="stkForm('${t}')"><div class="row"><b>${TN[t]}</b><span class="tag ${pool(t)<=0?'d':pool(t)<15?'w':''}">${rolls(pool(t))}</span></div><div class="muted">${qs(pool(t))} متر</div></div>`).join('')+`<div class="card" onclick="stkForm('b')"><div class="row"><b>شنطة</b><span class="tag ${stock(bp)<=0?'d':''}">${qs(stock(bp))} قطعة</span></div></div>`}
function stkForm(t){const b=t==='b';const cur=b?qs(stock(bagP()))+' قطعة':rolls(pool(t));
 modal(`<h3>${b?'شنطة':TN[t]}</h3><div class="muted">دلوقتي: ${cur}</div>${b?`<label>عدد القطع</label><input id="sk_q" type="number" step="any" inputmode="decimal" value="1">`:`<label>عدد اللفات (كل لفة ${ROLL} م)</label><input id="sk_q" type="number" step="any" inputmode="decimal" value="1"><label>أو اكتب أمتار (اختياري)</label><input id="sk_m" type="number" step="any" inputmode="decimal">`}<button class="btn" onclick="stkDo('${t}',1)">+ إضافة للمخزون</button><button class="btn r" onclick="stkDo('${t}',-1)">− سحب من المخزون</button><button class="btn s" onclick="stkBuy('${t}')">تسجيل شراء بالسعر (فاتورة شراء)</button><button class="btn s" onclick="modal()">إلغاء</button>`)}
function stkBuy(t){modal();newPurch();const d=document.querySelector('#pl [data-pline]');d.querySelector('.pk').value=t==='b'?'b':t;pBody(d,t==='b'?'b':t)}
function stkDo(t,sg){const b=t==='b';const q=n($('#sk_q').value),m=b?0:n(($('#sk_m')||{}).value);const amt=b?q:(m>0?m:q*ROLL);if(amt<=0)return alert('اكتب العدد');
 if(sg<0){const cur=b?stock(bagP()):pool(t);if(amt>cur&&!confirm('الكمية أكتر من اللي في المخزن. كمل؟'))return}
 if(b){const p=bagP();p.open=String(qf(n(p.open)+sg*amt))}else{D.po=D.po||{};D.po[t]=qf(n(D.po[t])+sg*amt)}
 save();modal();render()}
function editProd(id){const p=id?find('products',id):{};modal(`<h3>${id?'تعديل صنف':'صنف جديد'}</h3>
 <label>النوع (جلد): رصيد منفصل لكل نوع؟</label><select id="f_bt" onchange="document.getElementById('bt1').style.display=this.value==='1'?'block':'none'"><option value="">لأ</option><option value="1" ${p.bt==='1'?'selected':''}>أيوه (واحد منفاخ / اتنين منفاخ)</option></select>
 <div id="bt1" class="muted" style="display:${p.bt==='1'?'block':'none'}">رصيد الجلد بيتعدل من كارت "رصيد الجلد" فوق في الأصناف.</div>
 <label>وحدة البيع</label><select id="f_unit"><option value="قطعة" ${U(p)==='قطعة'?'selected':''}>قطعة</option><option value="متر" ${U(p)==='متر'?'selected':''}>متر (بيقبل كسور)</option></select>
 ${[['name','اسم الصنف'],['code','الكود / رقم القطعة'],['brand','الماركة'],['car','موديل العربية'],['cost','سعر الشراء للوحدة','number'],['price','سعر البيع للوحدة (للمتر لو جلد)','number'],['open','رصيد أول المدة','number'],['min','حد الطلب (تنبيه)','number'],['carM','أمتار العربية كلها','number'],['doorM','أمتار الباب الواحد','number'],['priceDoor','سعر الباب الواحد (اختياري، بيتكتب لوحده لما تدوس باب)','number'],['priceCar','سعر العربية كلها (اختياري)','number'],['priceBag','سعر الشنطة (اختياري)','number']].map(([k,l,t])=>`<label>${l}</label><input id="f_${k}" ${t?'type="number" step="any" inputmode="decimal"':''} value="${esc(p[k]??'')}">`).join('')}
 <button class="btn" onclick="saveProd('${id||''}')">حفظ</button>${id?`<button class="btn r" onclick="delProd('${id}')">حذف</button>`:''}<button class="btn s" onclick="modal()">إلغاء</button>`)}
function saveProd(id){const o={};['name','code','brand','car','cost','price','open','min','carM','doorM','priceDoor','priceCar','priceBag','o1','o2','o3'].forEach(k=>o[k]=$('#f_'+k).value);o.unit=$('#f_unit').value;o.bt=$('#f_bt').value;if(!o.name)return alert('اكتب الاسم');
 if(id)Object.assign(find('products',id),o);else D.products.push({id:uid('P'),...o});save();modal();render()}
function delProd(id){if(D.sales.concat(D.purchases).some(s=>s.lines.some(l=>l.pid===id)))return alert('الصنف عليه حركة، مينفعش يتحذف');if(!confirm('تحذف؟'))return;{const pp=find('products',id);if(pp&&(pp.carM||pp.name==='شنطة')){D.noSeed=D.noSeed||[];D.noSeed.push(pp.name)}}D.products=D.products.filter(p=>p.id!==id);save();modal();render()}
function cstat(c){const ss=D.sales.filter(s=>s.cid===c.id);const t=ss.reduce((a,s)=>a+stotal(s),0),pd=ss.reduce((a,s)=>a+n(s.paid),0);return {t,pd,bal:t-pd}}
function cust(){return `<button class="btn" onclick="editCust()">+ عميل جديد</button>${search('دور بالاسم أو التليفون')}`+D.customers.filter(c=>!q||(c.name+c.phone).includes(q)).map(c=>{const o=owed(c);
 return `<div class="card" onclick="custView('${c.id}')"><div class="row"><b>${esc(c.name)}</b>${o>0?`<span class="tag d">عليه ${money(o)}</span>`:''}</div><div class="muted">${esc(c.phone||'—')} ${esc(c.car||'')}</div><div class="row muted"><span>اشترى بـ ${money(cstat(c).t)}</span><span>الباقي عليه ${money(cstat(c).bal)}</span></div></div>`}).join('')}
function custView(id){const c=find('customers',id),st=cstat(c),ss=D.sales.filter(x=>x.cid===id).slice().reverse();
 modal(`<h3>${esc(c.name)}</h3><div class="muted">${esc(c.phone||'—')} ${esc(c.car||'')}</div>
 <div class="grid"><div class="stat"><small>اشترى بـ</small><div>${money(st.t)}</div></div><div class="stat"><small>دفع</small><div>${money(st.pd)}</div></div></div>
 <div class="stat"><small>الباقي عليه</small><div>${money(st.bal)}</div></div>
 <button class="btn" onclick="payCust('${id}')">تسجيل دفعة</button><button class="btn s" onclick="editCust('${id}')">تعديل البيانات</button>
 <h3>الدفعات</h3>${ss.flatMap(x=>(x.pays||[]).map(p=>({...p,no:x.no}))).sort((a,b)=>a.d<b.d?1:-1).map(p=>`<div class="row muted card"><span>${p.d} • ${p.m}</span><span>${money(p.amt)} (فاتورة #${p.no})</span></div>`).join('')||'<div class="muted">مفيش دفعات مسجلة</div>'}<h3>فواتيره</h3>${ss.map(x=>`<div class="card" onclick="showInv('${x.id}')"><div class="row"><b>#${x.no}</b><span>${money(stotal(x))}</span></div><div class="row muted"><span>${x.date}</span><span>باقي ${money(stotal(x)-n(x.paid))}</span></div></div>`).join('')||'<div class="muted">مفيش فواتير</div>'}
 <button class="btn s" onclick="modal()">إغلاق</button>`)}
function payCust(id){const st=cstat(find('customers',id));if(st.bal<=0)return alert('مفيش عليه فلوس');payForm('c',id,st.bal)}
function editCust(id){const c=id?find('customers',id):{};modal(`<h3>${id?'بيانات العميل':'عميل جديد'}</h3>
 ${[['name','الاسم'],['phone','التليفون'],['car','نوع العربية'],['addr','العنوان'],['note','ملاحظات']].map(([k,l])=>`<label>${l}</label><input id="c_${k}" value="${esc(c[k]||'')}">`).join('')}
 <button class="btn" onclick="saveCust('${id||''}')">حفظ</button>${id&&id!=='C0'?`<button class="btn r" onclick="delCust('${id}')">حذف</button>`:''}<button class="btn s" onclick="modal()">إغلاق</button>`)}
function saveCust(id){const o={};['name','phone','car','addr','note'].forEach(k=>o[k]=$('#c_'+k).value);if(!o.name)return alert('اكتب الاسم');
 if(id)Object.assign(find('customers',id),o);else D.customers.push({id:uid('C'),...o});save();modal();render()}
function delCust(id){if(D.sales.some(s=>s.cid===id))return alert('العميل عليه فواتير');if(!confirm('تحذف؟'))return;D.customers=D.customers.filter(c=>c.id!==id);save();modal();render()}
let INST=null;
const isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
function instUI(){const b=document.getElementById('instBtn'),h=document.getElementById('instHint');if(!b||!h)return;
 if(isStandalone()){b.style.display='none';h.innerHTML='التطبيق متثبت على الشاشة.';return}
 b.style.display=INST?'':'none';
 h.innerHTML=INST?'':'<b>أندرويد (كروم):</b> افتح اللينك في كروم، دوس ⋮ فوق على اليمين واختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».<br><b>آيفون (سفاري):</b> دوس زر المشاركة ثم «إضافة إلى الشاشة الرئيسية».<br>لو اللينك مفتوح جوه واتساب، اضغط ⋮ واختار «فتح في كروم» الأول.'}
function doInstall(){if(!INST){alert('التثبيت التلقائي مش متاح هنا. اتبع الخطوات اللي تحت.');return}const e=INST;INST=null;e.prompt();Promise.resolve(e.userChoice).then(()=>instUI(),()=>instUI())}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();INST=e;instUI()});
addEventListener('appinstalled',()=>{INST=null;instUI()});
function more(){return `<div class="card"><b>تثبيت التطبيق على الموبايل</b><p class="muted">لو ثبته على الشاشة هيفتح بضغطة واحدة من غير ما تكتب اللينك.</p><button class="btn" id="instBtn" onclick="doInstall()" style="display:none">تثبيت التطبيق</button><div class="muted" id="instHint"></div></div><div class="card"><b>بيانات الجهاز</b><div class="muted" style="font-size:12px;white-space:pre-line">${esc(devText())}</div><button class="btn s" onclick="shareDev()">ابعت بيانات الجهاز للمالك</button></div><div class="card"><b>نسخة احتياطية</b><p class="muted">البيانات محفوظة على الموبايل ده بس. خد نسخة كل فترة.</p><button class="btn" onclick="backup()">حفظ نسخة احتياطية</button>
 <label class="btn s" style="display:block;text-align:center">استرجاع نسخة<input type="file" accept=".json" style="display:none" onchange="restore(this)"></label></div>
 ${autoCard()}<div class="card"><button class="btn s" onclick="chPin()">تغيير الرقم السري</button><div class="muted" style="font-size:12px">الرقم السري لكل موبايل أو متصفح لوحده، ومحفوظ على الجهاز ده بس.</div></div><div class="card"><button class="btn r" onclick="resetAll()">مسح كل العمليات وتصفير المخزون</button></div><div class="card"><b>ديون الموردين</b>${D.suppliers.map(s=>`<div class="row"><span>${esc(s.name)}</span><span>${money(owedS(s))}</span></div>`).join('')||'<div class="muted">مفيش موردين</div>'}</div>
 <div class="card"><div class="muted">إصدار ٣٣</div><b>جرد الأصناف (CSV)</b><button class="btn s" onclick="csv()">تصدير</button></div>`}
function devId(){let v=localStorage.getItem('juanstore.dev');if(!v){v='J'+Math.random().toString(36).slice(2,8).toUpperCase();localStorage.setItem('juanstore.dev',v)}return v}
function devText(){const ua=navigator.userAgent;const m=(ua.match(/Android[^;]*;([^)]+)/)||[])[1]||(/(iPhone|iPad)/.test(ua)?'آيفون/آيباد':'كمبيوتر');const br=/Chrome/.test(ua)?'كروم':/Safari/.test(ua)?'سفاري':/Firefox/.test(ua)?'فايرفوكس':'متصفح تاني';return 'كود الجهاز: '+devId()+'\nالموبايل: '+m.trim()+'\nالمتصفح: '+br+'\nفواتير: '+D.sales.length+'\nأصناف: '+D.products.length+'\nعملاء: '+D.customers.length+'\nآخر نسخة احتياطية: '+(localStorage.getItem('juanstore.bk')||'مفيش')}
function shareDev(){const n=SHOP_PH.replace(/\D/g,'').replace(/^0/,'20');open('https://wa.me/'+n+'?text='+encodeURIComponent(devText()))}
function backup(){localStorage.setItem('juanstore.bk',today());DB.setMeta('lastBackup',today());const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(D)],{type:'application/json'}));a.download='juanstore-backup-'+today()+'.json';a.click()}
function restore(i){const f=i.files[0];if(!f)return;f.text().then(t=>{try{const o=JSON.parse(t);if(!o.products)throw 0;if(!confirm('ده هيمسح البيانات الحالية. كمل؟'))return;D=o;save();render()}catch(e){alert('الملف غلط')}})}
function csv(){const r=[['code','name','unit','brand','car','cost','price','stock','واحد منفاخ','اتنين منفاخ']].concat(D.products.map(p=>[p.code,p.name,U(p),p.brand,p.car,p.cost,p.price,stock(p),p.bt==='1'?stock(p,'1'):'',p.bt==='1'?stock(p,'2'):'']));
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+r.map(x=>x.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\n')],{type:'text/csv'}));a.download='stock.csv';a.click()}
const _render=render;render=function(){_render();instUI()};
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
DB.autoSnap(D);
render();

/* ===== إضافات إصدار ٣٢ ===== */
function bkBanner(){
  const last=localStorage.getItem('juanstore.bk');
  const days=last?Math.floor((Date.now()-new Date(last).getTime())/864e5):999;
  if(days<7)return '';
  const msg=last?('آخر نسخة احتياطية من '+days+' يوم'):'لسه ما عملتش نسخة احتياطية';
  return `<div class="card" style="background:#fff0c2;border:1px solid #e0b84a"><b>⚠️ ${msg}</b><div class="muted">احفظ نسخة على موبايلك أو ابعتها لنفسك على واتساب.</div><button class="btn sm" onclick="backup();render()">حفظ نسخة دلوقتي</button></div>`
}
function autoCard(){
  const l=DB.autoList||[];
  if(!l.length)return '';
  return `<div class="card"><b>نسخ تلقائية على الجهاز</b><div class="muted" style="font-size:12px">بتتحفظ لوحدها مرة كل يوم (آخر ${l.length}).</div>${l.map(d=>`<div class="row" style="margin-top:6px"><span>${d}</span><button class="btn sm s" onclick="restoreAuto('${d}')">استرجاع</button></div>`).join('')}</div>`
}
async function restoreAuto(d){
  if(!confirm('هترجّع نسخة '+d+' وده هيمسح البيانات الحالية. كمل؟'))return;
  const o=await DB.getAuto(d);if(!o)return alert('النسخة مش موجودة');
  D=o;save();render();alert('تم الاسترجاع')
}


/* لو كتبت "شنطة" في بيان الفاتورة (مثال: ٢ باب + شنطة) ومضفتش الشنطة كصنف مستقل، بنخصمها من المخزون لوحدنا */
function bagAuto(s){return;
  const bp=bagP();
  if(s.lines.some(l=>l.pid===bp.id))return;
  const ar='٠١٢٣٤٥٦٧٨٩';let q=0;
  s.lines.forEach(l=>{const t=String(l.lab||'');if(!t.includes('شنط'))return;
    const m=t.replace(/[٠-٩]/g,c=>ar.indexOf(c)).match(/(\d+)\s*شنط/);q+=m?+m[1]:1});
  if(q>0)s.lines.push({pid:bp.id,t:'',lab:q+' شنطة (اتخصمت تلقائي)',car:'',qty:q,price:0,amt:0})
}

/* نوع الجلد بيتكتب بإيدك. لو اسمه زي اسم لفة من المخزون بيتخصم منها */
const _nz=t=>String(t||'').replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/\s+/g,' ').trim();
function ltKey(t){const x=_nz(t);if(!x)return '';
  const ks=Object.keys(TN);const ex=ks.find(k=>_nz(TN[k])===x);if(ex)return ex;
  if(x.length<3)return '';const part=ks.filter(k=>_nz(TN[k]).includes(x));return part.length===1?part[0]:''}
function ltHint(inp){const h=inp.parentNode.querySelector('.lth');if(!h)return;const k=ltKey(inp.value);
  h.textContent=!inp.value.trim()?'':k?('✓ هيتخصم من: '+TN[k]):'⚠ مش مطابق لأي لفة — مش هيتخصم من اللفات (اختار من الاقتراحات)'}
document.body.insertAdjacentHTML('beforeend','<datalist id="ltlist">'+Object.keys(TN).map(k=>'<option value="'+TN[k]+'">').join('')+'</datalist>');

/* ===== فاتورة بيع مبسطة ===== */
function newSale(){
  const cars=D.products.filter(p=>p.bt==='1'&&!p.gen).map(p=>p.name).concat(D.cars||[]);
  modal(`<h3>فاتورة بيع</h3>
  <label>العميل</label><select id="sc">${D.customers.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select>
  <button class="btn s" onclick="addCustQ()">+ عميل جديد</button>
  <label>نوع العربية</label><input id="ssc" list="sscl" autocomplete="off" placeholder="اكتب نوع العربية"><datalist id="sscl">${[...new Set(cars)].map(c=>`<option value="${esc(c)}">`).join('')}</datalist>
  <div><label>نوع الجلد</label><input id="ssl" list="ltlist" autocomplete="off" placeholder="اكتب نوع الجلد" oninput="ltHint(this)"><div class="muted lth" style="font-size:12px"></div></div>
  <label>عدد الأمتار</label><input id="ssm" type="number" step="any" inputmode="decimal">
  <label>وصف الأبواب (اكتبه بإيدك)</label><input id="ssn" type="text" autocomplete="off" placeholder="مثال: ٢ باب أمامي">
  <label>سعر الأبواب (اكتبه)</label><input id="ssd" type="number" step="any" inputmode="decimal" oninput="simpTot()">
  <label>الشنطة</label><select id="ssb" onchange="bagTog();simpTot()"><option value="">لا</option><option value="1">نعم</option></select>
  <div id="ssbw" style="display:none"><label>سعر الشنطة (اكتبه)</label><input id="ssp" type="number" step="any" inputmode="decimal" oninput="simpTot()"></div>
  <div class="card" id="sst" style="font-weight:700">الإجمالي: ٠</div>
  <label>المدفوع (فاضي = دفع كله)</label><input id="sp" type="number" inputmode="decimal">
  <label>طريقة الدفع</label><select id="spm">${PM.map(m=>`<option>${m}</option>`).join('')}</select>
  <button class="btn" onclick="saveSimple()">حفظ الفاتورة</button><button class="btn s" onclick="modal()">إلغاء</button>
  <button class="btn s sm" onclick="newSaleFull()">فاتورة تفصيلية (أصناف تانية)</button>`)
}
function bagTog(){const w=document.getElementById('ssbw');if(w)w.style.display=$('#ssb').value==='1'?'':'none'}
function simpTot(){const t=n($('#ssd').value)+($('#ssb').value==='1'?n($('#ssp').value):0);$('#sst').textContent='الإجمالي: '+money(t)+' ج.م'}
function saveSimple(){
  const car=$('#ssc').value.trim(),lt=$('#ssl').value.trim(),t=ltKey(lt),m=n($('#ssm').value),nd=$('#ssn').value.trim(),dp=n($('#ssd').value),bag=$('#ssb').value==='1',bp=bag?n($('#ssp').value):0;
  if(!m&&!dp&&!bag)return alert('اكتب الأمتار والسعر');
  const lines=[];
  if(m||dp){
    const prod=D.products.find(p=>p.bt==='1'&&!p.gen&&p.name===car)||D.products.find(p=>p.bt==='1'&&p.gen)||D.products.find(p=>p.bt==='1');
    if(!t&&!confirm('نوع الجلد مش مطابق لأي لفة، فمش هيتخصم من اللفات. تكمل؟'))return;
    if(t&&pool(t)<m&&!confirm(UNL?'الأمتار أكتر من المتاح من '+TN[t]+' ('+qs(pool(t))+' م). كمل؟':'الكمية أكتر من المخزون المسجل. كمل؟'))return;
    if(!dp&&!confirm('سعر الأبواب فاضي. تكمل؟'))return;
    lines.push({pid:prod.id,t:t,lt:lt,lab:nd,car:car,qty:m,price:dp,amt:dp});
  }
  if(bag){
    const b=bagP();
    if(stock(b)<1&&!confirm(UNL?'الشنطة في المخزون ('+qs(stock(b))+'). كمل؟':'الكمية أكتر من المخزون المسجل. كمل؟'))return;
    if(!bp&&!confirm('سعر الشنطة فاضي. تكمل؟'))return;
    lines.push({pid:b.id,t:'',lt:'',lab:'شنطة',car:car,qty:1,price:bp,amt:bp});
  }
  const s={id:uid('S'),no:(D.sn=Math.max(n(D.sn),...D.sales.map(x=>n(x.no)))+1),date:today(),cid:$('#sc').value,emp:'',lines};
  const pv=$('#sp').value;s.paid=pv===''?stotal(s):n(pv);s.pays=s.paid>0?[{d:today(),amt:s.paid,m:$('#spm').value}]:[];
  D.sales.push(s);save();modal();render();showInv(s.id)
}
