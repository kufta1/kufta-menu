window.initOrder=d=>{
const dlg=document.body.appendChild(document.createElement('dialog'));dlg.className='ord';
let en,box,step,q,n,k,h,wk=0,wh=0;
const WW=+(d.set.ww??5),ww=()=>WW*(wk+wh);
const T=(a,e)=>en?e:a,name=i=>esc(en?i.en||i.n:i.n),all=()=>d.s.flatMap(s=>s.items);
[0,1].forEach(s=>document.querySelectorAll('#k'+s+' figure').forEach((f,x)=>{const it=d.s[s].items.filter(i=>!i.off)[x];const b=f.querySelector('figcaption').appendChild(document.createElement('button'));b.className='pick';b.textContent='اطلب';b.onclick=()=>{box=it;n=+((it.n.match(/×\s*(\d+)/)||[])[1]||0);k=0;h=0;wk=0;wh=0;q=new Map();step=0;if(!n){q.set(it,1);box=null}en=document.documentElement.lang==='en';draw();dlg.showModal()}}));
const total=()=>(box?box.p+ww():0)+[...q].reduce((t,[i,c])=>t+i.p*c,0);
const cnt=(id,label,v)=>`<div class="cn"><span>${label}</span><button data-c="${id}" data-v="-1" aria-label="-">−</button><b>${v}</b><button data-c="${id}" data-v="1" aria-label="+">+</button></div>`;
const cards=s=>`<div class="og">${d.s[s].items.filter(i=>!i.off).sort((a,b)=>/بوكس/.test(b.n)-/بوكس/.test(a.n)).map((i,x)=>`<div class="oc${q.get(i)?' on':''}" style="--d:${x*60}ms">${i.img?`<img src="${esc(i.img)}" alt="">`:''}<span>${name(i)}<small>${i.p} ${T('ج','EGP')}</small>${i.note&&!en?`<small class="nt">${esc(i.note)}</small>`:''}</span>${cnt(all().indexOf(i),'',q.get(i)||0)}</div>`).join('')}</div>`;
function draw(anim=true){const y=dlg.scrollTop;const titles=[n?T('وزّع البوكس على مزاجك','Build your box'):T('اختار ساندوتشاتك','Pick your sandwiches'),T('ضيف سلطة وحرش جنبها','Add salads and sides'),T('وتشرب إيه؟','Something to drink?'),T('طلبك جاهز','Your order'),T('اعرض طلبك على الكاشير','Show this to the cashier')];
const kinds=()=>[['k',T('كفتة','Kufta'),k,'كوفتا'],['wk',T('كفتة حبة كاملة','Whole wheat Kufta'),wk,'كوفتا خبز حبة كاملة'],['h',T('حواوشي','Hawawshi'),h,'حواوشي'],['wh',T('حواوشي حبة كاملة','Whole wheat Hawawshi'),wh,'حواوشي خبز حبة كاملة']];
const rows=[...(box?[[`${name(box)}<small class="det">${kinds().filter(x=>x[2]).map(x=>`${x[2]}× ${x[1]}`).join('<br>')}</small>`,1,box.p+ww()]]:[]),...[...q].map(([i,v])=>[name(i),v,i.p*v])];
const list=`<ul>${rows.map(([m,v,p])=>`<li><em>${v}×</em><span>${m}</span><b>${p}</b></li>`).join('')}</ul>`;
let c;
if(step===0)c=box?(box.img?`<img class="hero" src="${esc(box.img)}" alt="">`:'')+`<h4>${name(box)}</h4><p class="left${k+h+wk+wh===n?' ok':''}">${k+h+wk+wh===n?T('تمام، البوكس كمل ✓','Box complete ✓'):T(`اختار ${n} ساندوتشات، فاضل ${n-k-h-wk-wh}`,`Pick ${n} sandwiches, ${n-k-h-wk-wh} left`)}</p>`+kinds().map(([id,label,v,key])=>{const img=(d.s[0].items.find(i=>i.n===key)||{}).img;return `<div class="kr${v?' on':''}">${img?`<img src="${esc(img)}" alt="">`:''}<div><span>${label}</span>${id[0]==='w'?`<small>+${WW} ${T('ج','EGP')}</small>`:''}</div>${cnt(id,'',v)}</div>`}).join(''):`<div class="sw">${d.s[0].items.filter(i=>!i.off).map(i=>`<div class="sr${q.get(i)?' on':''}">${i.img?`<img src="${esc(i.img)}" alt="">`:''}<div><span>${name(i)}</span><small>${i.p} ${T('ج','EGP')}</small>${cnt(all().indexOf(i),'',q.get(i)||0)}</div></div>`).join('')}</div>`;
else if(step<3)c=cards(step+1);
else if(step===3)c=list+`<button class="go" data-a="n">${T('اعرض طلبك على الكاشير','Show order to cashier')}</button><a class="call2" href="tel:${PHONE}">${T('أو اطلب بالتليفون ','Or call ')+PHONE}</a>`;
else c=`<div class="cash">${list}<p>${T('الإجمالي','Total')}</p><strong>${total()} ${T('ج','EGP')}</strong></div>`;
dlg.innerHTML=`<div class="bar4">${[0,1,2,3].filter(()=>step<4).map(x=>`<i class="${x<=step?'on':''}"></i>`).join('')}</div><button class="x" data-a="x" aria-label="${T('إغلاق','Close')}">✕</button><h3>${titles[step]}</h3><div class="${anim?'pane':''}">${c}</div><div class="ft"><b>${total()} ${T('ج','EGP')}</b>${step?`<button class="bk" data-a="b">${T('رجوع','Back')}</button>`:''}${step<3?`<button class="nx" data-a="n" ${(box?k+h+wk+wh===n:total())?'':'disabled'}>${step>0&&![...q.keys()].some(i=>d.s[step+1].items.includes(i))?T('تخطّي','Skip'):T('التالي','Next')}</button>`:''}</div>`;
if(!anim)dlg.scrollTop=y;else dlg.scrollTop=0}
dlg.onclick=e=>{const b=e.target.closest('button');if(!b)return;const{a,c,v}=b.dataset;
if(a==='x')return dlg.close();if(a==='n'){step++;return draw()}if(a==='b'){step--;return draw()}
if(['k','h','wk','wh'].includes(c)){const m={k,h,wk,wh},room=n-k-h-wk-wh;m[c]=Math.max(0,m[c]+(+v>0?Math.min(1,room):-1));({k,h,wk,wh}=m)}

else{const i=all()[c],m=Math.max(0,(q.get(i)||0)+ +v);m?q.set(i,m):q.delete(i)}draw(false)}}
