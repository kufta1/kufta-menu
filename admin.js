let D,db=live?supabase.createClient(CFG.url,CFG.key):null;
async function start(){if(live&&!(await db.auth.getSession()).data.session){$('#app').innerHTML='<h3>دخول المدير</h3><input id="em" type="email" placeholder="الإيميل"> <input id="pw" type="password" placeholder="الباسورد"> <button data-a="login">دخول</button><p id="msg"></p>';return}try{D=await loadMenu({strict:true});D.set=D.set||structuredClone(DEFAULT.set);draw()}catch(e){$('#app').innerHTML=`<h3>تعذر تحميل بيانات القائمة</h3><p>${esc(e.message)}</p><button data-a="retry">إعادة المحاولة</button>`}}
const inp=(a,i,f,ph,t='text')=>`<input class="n" type="${t}" min="0" placeholder="${ph}" aria-label="${ph}" data-s="${a}" data-i="${i}" data-f="${f}" value="${esc(D.s[a].items[i][f])}">`;
function draw(){
 const y=scrollY;
 const settings=[["phone","رقم الطلبات"],["ww","زيادة الحبة الكاملة جوه البوكس (ج)"],["ig","لينك انستجرام"],["tt","لينك تيك توك"],["fb","لينك فيسبوك"]];
 $('#app').innerHTML=`
  <header class="page-head">
  <div class="brand-group">
   <div class="brand-lockup"><img class="brand-logo" src="images/0.webp" alt="شعار كوفتا"></div>
   <div><span class="eyebrow">إدارة المنيو</span><h1>لوحة تحكم كوفتا</h1><p>عدّل الأصناف والأسعار والصور بسهولة.</p></div>
  </div>
   <span class="mode">${live?'متصل':'وضع تجربة'}</span>
  </header>
  ${live?'':'<p class="notice"><b>وضع تجربة:</b> التعديلات تُحفظ على هذا الجهاز فقط حتى ربط Supabase.</p>'}
  <section class="panel settings">
   <div class="panel-head"><div><span class="eyebrow">بيانات التواصل</span><h2>الإعدادات</h2></div><span class="panel-hint">تظهر هذه البيانات في المنيو</span></div>
   <div class="settings-grid">${settings.map(([f,l])=>`<label class="field"><span>${l}</span><input ${f==='phone'||f==='ig'||f==='tt'||f==='fb'?'dir="ltr"':''} data-g="${f}" value="${esc(D.set[f]??(f==="ww"?5:""))}"></label>`).join("")}</div>
  </section>
  <div class="menu-heading"><div><span class="eyebrow">قائمة المنتجات</span><h2>الأقسام والأصناف</h2></div><span class="panel-hint">${D.s.length} أقسام</span></div>
  ${D.s.map((s,a)=>`
   <section class="category">
    <details open>
     <summary class="category-summary"><span class="category-mark">${a+1}</span><span class="category-name"><strong>${esc(s.title||'قسم جديد')}</strong><small>${s.items.length} أصناف</small></span><span class="disclosure">⌄</span></summary>
     <div class="category-body">
      <div class="section-fields">
       <label class="field"><span>اسم القسم بالعربي</span><input data-t="${a}" data-f2="title" value="${esc(s.title)}"></label>
       <label class="field" dir="ltr"><span>Section name in English</span><input data-t="${a}" data-f2="en" value="${esc(s.en)}"></label>
      </div>
      <div class="items">${s.items.map((it,i)=>`
       <article class="item-card">
        <details>
         <summary class="item-summary">
          ${it.img?`<img src="${esc(it.img)}" alt="" loading="lazy">`:'<span class="image-placeholder">صورة</span>'}
          <span class="item-name"><strong>${esc(it.n||'صنف جديد')}</strong><small>${esc(it.en||'')}</small></span>
          <span class="item-price">${esc(it.p)} ج</span>
          <span class="availability ${it.off?'unavailable':''}">${it.off?'غير متاح':'متاح'}</span>
          <span class="disclosure">⌄</span>
         </summary>
         <div class="item-editor">
          <div class="item-fields">
           ${inp(a,i,'n','الاسم بالعربي')}
           ${inp(a,i,'en','English name')}
           ${inp(a,i,'p','السعر','number')}
           ${inp(a,i,'note','وصف')}
          </div>
          <label class="availability-toggle"><input type="checkbox" data-s="${a}" data-i="${i}" data-f="off" ${it.off?'':'checked'}><span>متاح للطلب</span></label>
          <div class="image-actions">
           <label class="file-button">تغيير صورة الصنف<input type="file" accept="image/*" data-s="${a}" data-i="${i}" data-f="img"></label>
           ${it.img?`<button class="lite" data-a="noimg" data-s="${a}" data-i="${i}">إزالة الصورة</button>`:''}
           ${it.card!=null?`<label class="file-button">صورة الكارت الكبير<input type="file" accept="image/*" data-s="${a}" data-i="${i}" data-f="cardImg"></label>`:''}
          </div>
          <div class="item-actions">
           <button class="lite" data-a="up" data-s="${a}" data-i="${i}" aria-label="نقل ${esc(it.n)} للأعلى">↑ للأعلى</button>
           <button class="lite" data-a="down" data-s="${a}" data-i="${i}" aria-label="نقل ${esc(it.n)} للأسفل">↓ للأسفل</button>
           ${it.card==null?`<button class="red" data-a="del" data-s="${a}" data-i="${i}">حذف الصنف</button>`:''}
          </div>
         </div>
        </details>
       </article>`).join('')}</div>
      <button class="add-button" data-a="add" data-s="${a}">＋ إضافة صنف جديد</button>
     </div>
    </details>
   </section>`).join('')}
  <div class="save-dock"><button class="bar" data-a="save">حفظ التعديلات</button></div>`;
 scrollTo(0,y)
}
async function shrink(f){const m=await createImageBitmap(f),k=Math.min(1,900/Math.max(m.width,m.height)),c=document.createElement('canvas');c.width=m.width*k;c.height=m.height*k;c.getContext('2d').drawImage(m,0,0,c.width,c.height);return c}
addEventListener('change',async e=>{const t=e.target,{s,i,f,g,t:sec,f2}=t.dataset;if(g){D.set[g]=t.value.trim();return}if(f2){D.s[sec][f2]=t.value;return}if(!f)return;const o=D.s[s].items[i];
if(f==='off')o.off=!t.checked;else if(f==='p')o.p=+t.value;else if((f==='img'||f==='cardImg')){if(!t.files[0])return;const c=await shrink(t.files[0]);
if(live){const blob=await new Promise(r=>c.toBlob(r,'image/webp',.82)),nm=Date.now()+'.webp';const{error}=await db.storage.from('kufta-images').upload(nm,blob,{contentType:blob.type});if(error)return alert(error.message);o[f]=db.storage.from('kufta-images').getPublicUrl(nm).data.publicUrl}else o[f]=c.toDataURL('image/webp',.8);draw()}else o[f]=t.value});
addEventListener('click',async e=>{const b=e.target.closest('[data-a]');if(!b)return;const{a,s,i}=b.dataset;
if(a==='login'){const{error}=await db.auth.signInWithPassword({email:$('#em').value,password:$('#pw').value});return error?$('#msg').textContent='بيانات غلط':start()}
if(a==='retry')return start();
if(a==='save'){try{if(live){const{data,error}=await db.from('kufta_menu').upsert({id:1,data:D}).select();if(error||!data.length)throw 0}else localStorage.setItem('kufta',JSON.stringify(D));b.textContent='اتحفظ ✓'}catch(x){b.textContent='الحفظ فشل، جرّب تاني'}return}
if(a==='del'){if(b.textContent!=='تأكيد الحذف'){b.textContent='تأكيد الحذف';return}D.s[s].items.splice(i,1)}
if(a==='noimg')D.s[s].items[i].img='';if(a==='up'||a==='down'){const l=D.s[s].items,x=+i,y=x+(a==='up'?-1:1);if(l[y])[l[x],l[y]]=[l[y],l[x]]}if(a==='add')D.s[s].items.push({n:'صنف جديد',en:'New item',p:0,note:'',img:'',off:false});draw()});
start();
