{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const DEMO={demo:1,bed:'',glu:'14,2',dm:'none',cp:[1,1,1,1],log:[],age:'62',sex:'m',kg:'60',cm:'165',sbp:'82',dbp:'45',hr:'108',goal:'65',lac:'4,2',k:'3,9',cre:'110',shock:'nk',rass:'1',rassT:'-1',cpot:'4',tube:true,cvc:true,wmode:'auto',sel:null,dose:{},done:{},t0:null};
const BLANK={bed:'',glu:'',dm:'none',cp:[0,0,0,0],log:[],age:'',sex:'m',kg:'',cm:'',sbp:'',dbp:'',hr:'',goal:'65',lac:'',k:'',cre:'',shock:'nk',rass:'',rassT:'-1',cpot:'',tube:false,cvc:false,wmode:'auto',sel:null,dose:{},done:{},t0:null};
const load=(st,k)=>{try{return JSON.parse(st().getItem(k))}catch{return null}},save=(st,k,v)=>{try{st().setItem(k,JSON.stringify(v))}catch{}};
const SS=()=>sessionStorage,LS=()=>localStorage;
let S,mixes=load(LS,'btd-mix')||{},undo=null;
const RASS=[[4,'Hung hăng'],[3,'Rất kích động'],[2,'Kích động'],[1,'Bồn chồn'],[0,'Tỉnh, yên'],[-1,'Lơ mơ'],[-2,'An thần nhẹ'],[-3,'An thần vừa'],[-4,'An thần sâu'],[-5,'Không đánh thức được']].map(([v,l])=>[String(v),`${v>0?'+':v<0?'−':''}${Math.abs(v)} ${l}`]);
const CPOT=[['Nét mặt',['Thư giãn','Căng','Nhăn nhó']],['Cử động',['Không cử động','Tự vệ','Vật vã']],['Trương lực cơ',['Mềm','Căng cứng','Rất căng']],['Theo máy thở hoặc phát âm',['Hợp tác, nói bình thường','Ho, than thở','Chống máy, kêu khóc']]];
const FIELDS=[['bed','Giường','mã'],['age','Tuổi','năm'],['sex','Giới',0,[['m','Nam'],['f','Nữ']]],['kg','Cân nặng','kg'],['cm','Chiều cao','cm'],['hr','Mạch','l/ph'],['sbp','HATT','mmHg'],['dbp','HATTr','mmHg'],['goal','MAP đích',''],['lac','Lactat','mmol/L'],['k','Kali','mmol/L'],['cre','Creatinin','µmol'],['glu','Glucose','mmol/L'],
 ['dm','Biến chứng tăng đường huyết',0,[['none','Không có DKA, HHS'],['dka','Toan ceton (DKA)'],['hhs','Tăng thẩm thấu (HHS)']],'w2'],['cpot','CPOT','0–8'],['rass','RASS hiện tại',0,[['','Chưa chấm'],...RASS],'w2'],
 ['rassT','RASS đích',0,RASS.slice(3),'w3'],
 ['shock','Loại sốc',0,[['nk','Nhiễm khuẩn'],['tim','Sốc tim'],['pv','Phản vệ'],['mau','Mất máu'],['tk','Thần kinh, giãn mạch'],['none','Không sốc']],'w3'],['wmode','Cân nặng để tính liều',0,[['auto','Tự động (BMI ≥ 30 thì hiệu chỉnh)'],['abw','Cân nặng thực'],['ibw','Cân nặng lý tưởng'],['adj','Cân nặng hiệu chỉnh']],'w3']];
const CK=[['tube','Đã đặt nội khí quản'],['cvc','Có catheter trung tâm'],['liver','Suy gan nặng'],['egg','Dị ứng trứng, đậu nành'],['block','Block AV cao độ, nhịp chậm'],['lvot','Tắc đường ra thất trái'],['maoi','Dùng IMAO trong 14 ngày']];
const GN={vm:'Vận mạch',gd:'Giảm đau',at:'An thần',dh:'Đường huyết'};
/* cập nhật DOM tại chỗ để không mất con trỏ khi đang gõ */
function morph(a,b){
 if(a.nodeType!==b.nodeType||a.nodeName!==b.nodeName){a.replaceWith(b);return}
 if(a.nodeType===3){if(a.data!==b.data)a.data=b.data;return}
 for(const x of [...a.attributes])if(!b.hasAttribute(x.name)&&x.name!=='open')a.removeAttribute(x.name);
 for(const x of b.attributes)if(a.getAttribute(x.name)!==x.value)a.setAttribute(x.name,x.value);
 const A=[...a.childNodes],B=[...b.childNodes];
 B.forEach((n,i)=>A[i]?morph(A[i],n):a.append(n));A.slice(B.length).forEach(n=>n.remove());
 if(/^(INPUT|SELECT)$/.test(a.nodeName)){if(a.type==='checkbox')a.checked=b.checked;else if(a!==document.activeElement&&a.value!==b.value)a.value=b.value}}
const put=(id,h)=>{const e=$(id),n=e.cloneNode(false);n.innerHTML=h;morph(e,n)};
const opt=(l,v)=>l.map(([k,t])=>`<option value="${esc(k)}"${String(k)===String(v)?' selected':''}>${esc(t)}</option>`).join('');
const inp=(id,v,x='')=>`<input id="${id}" inputmode="decimal" value="${esc(v)}" ${x}>`;

const mk=d=>d.mk||d.id;
function rowOf(d,p){
 const w=weightFor(d,p),m=mixFor(d,p,mixes[mk(d)]),st=d.start(p),dose=S.dose[d.id]??st[0];
 const raw=rateOf(d,dose,w.kg,m.conc),rate=r1(raw),c=checks(d,p,dose,m,rate);
 return {d,w,m,dose,raw,rate,...c,why:S.dose[d.id]==null?st[1]:`Liều đang đặt. Khởi đầu gợi ý: ${fmt(st[0])} ${d.unit}.`,start:st[0]}}
const cu=d=>`${d.mass}/mL`,amu=d=>d.mass==='IU'?'IU':'mg';
const ampT=(d,a)=>d.ins?`${a[0]/a[1]} IU/mL`:d.mass==='mcg'&&a[0]<1?`${fmt(a[0]*1000)} mcg/${fmt(a[1])} mL`:`${fmt(a[0])} ${amu(d)}/${fmt(a[1])} mL`;
const mixSteps=({d,m})=>[
 d.ins?`Rút ${fmt(m.amt)} IU (${fmt(m.draw)} mL) từ lọ ${ampT(d,m.a)} bằng bơm tiêm insulin. Đọc nhãn lọ: 100 hay 40 IU/mL.`:m.ampN<1?`Rút ${fmt(m.draw)} mL từ 1 ống ${ampT(d,m.a)}, bỏ phần thừa.`:`Lấy ${fmt(m.ampN)} ${d.vial||'ống'} ${ampT(d,m.a)}, tức ${fmt(m.draw)} mL thuốc.`,
 m.add>0?`Thêm ${fmt(m.add)} mL ${m.solv}.`:'Không pha thêm dung môi.',
 `Đủ ${fmt(m.vol)} mL, nồng độ ${fmt(m.conc)} ${cu(d)}. Dán nhãn: tên thuốc, nồng độ, giờ pha, người pha.`];
const sup=r=>{const s=supply(r.d,r.m,r.rate);return `${s.n} bơm, ${s.amp} ${r.d.ins?'lọ':r.d.vial||'ống'} ${ampT(r.d,r.m.a)}`};
const formula=r=>`${fmt(r.dose)} ${r.d.unit}${perKg(r.d)?` × ${fmt(r.w.kg)} kg`:''}${hourly(r.d)>1?' × 60 phút':''} ÷ ${fmt(r.m.conc)} ${cu(r.d)} = ${fmt(r.raw)} mL/h`;
function syringe(m,c){
 const f=Math.min(1,m.vol/50),x=8+f*220;let t='';
 for(let i=0;i<=50;i+=5)t+=`<path d="M${8+i*4.4} 8v${i%10?6:11}" stroke="#17101d" stroke-width="1.2"/>`;
 return `<svg viewBox="0 0 330 46" preserveAspectRatio="xMinYMid meet" role="img" aria-label="Bơm tiêm chứa ${fmt(m.vol)} mL"><path d="M0 21h8v4H0z" fill="#8d8197"/><rect x="8" y="7" width="232" height="32" rx="4" fill="#f4f0f7" stroke="#6d6078" stroke-width="1.5"/><rect x="9" y="8" width="${x-9}" height="30" rx="3" fill="${c}" opacity=".6"/><rect x="${x}" y="8" width="9" height="30" rx="2" fill="#2a2033"/><rect x="${x+9}" y="19" width="${Math.max(20,300-x)}" height="8" fill="#b7aac2" stroke="#6d6078"/><rect x="308" y="9" width="9" height="28" rx="3" fill="#8d8197"/>${t}</svg>`}
const HEX={vio:'#c79edb',blu:'#86cdee',yel:'#f6dc3a',ora:'#ff9d42',pnk:'#f3b0c3'};

function general(p,rs){
 const L=[],has=i=>rs.find(r=>r.d.id===i),dv=i=>has(i)?.dose||0,vm=rs.filter(r=>r.d.g==='vm');
 if(p.map<p.goal&&!vm.length)L.push([1,`MAP ${p.map} dưới đích ${p.goal} mà chưa chọn thuốc vận mạch.`]);
 if(p.shock==='mau')L.push([1,'Sốc mất máu: cầm máu và truyền máu là điều trị chính. Vận mạch chỉ là tạm thời.']);
 if(p.shock==='pv')L.push([1,'Phản vệ: tiêm bắp adrenalin và truyền dịch trước, bơm tiêm điện sau.']);
 if(p.shock==='nk'&&vm.length)L.push([0,'Sốc nhiễm khuẩn: bù dịch tinh thể, cấy máu và kháng sinh sớm song song với vận mạch.']);
 if(p.shock==='nk'&&p.age>=65)L.push([0,'Từ 65 tuổi, SSC 2026 gợi ý MAP đích ban đầu 60–65 mmHg.']);
 if(dv('nora')>=.25&&!has('vaso'))L.push([0,'Noradrenalin ≥ 0,25 mcg/kg/phút: xét thêm vasopressin 0,03 IU/phút thay vì chỉ tăng liều.','vaso']);
 if(has('vaso')&&!has('nora'))L.push([0,'Vasopressin nên dùng thêm vào noradrenalin, không dùng đơn độc.']);
 if(p.k<3.5&&vm.length)L.push([0,`Kali ${fmt(p.k)}: bù kali, catecholamin làm giảm kali thêm và dễ loạn nhịp.`]);
 if(p.k>=6)L.push([1,`Kali ${fmt(p.k)}: xử trí tăng kali ngay, làm ECG.`]);
 if(p.k>=6.5)L.push([1,'Kali ≥ 6,5: calci tĩnh mạch nếu ECG đổi; Actrapid 10 IU kèm glucose 25 g trong 15–30 phút, theo dõi đường huyết 6 giờ. Đây là liều riêng, không lấy từ bơm đang chạy.']);
 if(p.glu<4)L.push([1,`Đường huyết ${fmt(p.glu)}: glucose 30% 50 mL tĩnh mạch ngay, đo lại sau 15 phút.`]);
 if(p.glu>=10&&!has('insu')&&!has('inDK'))L.push([0,`Đường huyết ${fmt(p.glu)}: xét truyền Actrapid khi ≥ 10 mmol/L hai lần liên tiếp.`]);
 if(has('insu')&&has('inDK'))L.push([1,'Đang chọn hai bơm Actrapid: chỉ giữ một.']);
 if(has('adre')&&(has('insu')||has('inDK')))L.push([0,'Adrenalin làm tăng đường huyết: khi giảm adrenalin phải giảm insulin theo.']);
 if(isNaN(p.bmi)&&p.kg>=80)L.push([0,'Chưa có chiều cao: không kiểm tra được béo phì, liều đang tính theo cân nặng thực.']);
 if(p.lac>=2)L.push([0,`Lactat ${fmt(p.lac)}: đo lại sau 2 giờ.`]);
 if(['fent','morp','remi'].filter(has).length>1)L.push([1,'Đang chọn hai opioid cùng lúc: chỉ giữ một.']);
 if(['prop','mida','dexm'].filter(has).length>1)L.push([0,'Hai thuốc an thần cùng lúc: cộng dồn tụt huyết áp và ức chế hô hấp, giảm liều từng thuốc.']);
 if(vm.length&&rs.length>vm.length)L.push([0,'Vận mạch chạy nòng riêng. Không tiêm bolus hoặc tráng dây qua đường vận mạch.']);
 return L}

function timeline(rs){
 const ev=[];for(const g in MARKS){const n=rs.filter(r=>r.d.g===g);if(n.length)MARKS[g].forEach(([t,x])=>ev.push([t,g+t,GN[g],n[0].d.cls.slice(0,3),x]))}
 rs.forEach(({d})=>d.tl.forEach(([t,x])=>ev.push([t,d.id+t,d.name,d.cls.slice(0,3),x])));
 const m=new Map();ev.sort((a,b)=>a[0]-b[0]).forEach(e=>m.set(e[0],[...(m.get(e[0])||[]),e]));return [...m]}
const hm=t=>`${String(t.getHours()).padStart(2,'0')}:${String(t.getMinutes()).padStart(2,'0')}`;
const t0=()=>{const n=new Date();if(S.t0){const [h,m]=S.t0.split(':');n.setHours(+h,+m,0,0)}return n};
const el=t=>!t?'Bắt đầu':t<60?`+${t} phút`:t<1440?`+${t/60} giờ`:`+${t/1440} ngày`;
const at=t=>{const a=t0(),b=new Date(a.getTime()+t*6e4),k=Math.round((new Date(b).setHours(12,0,0,0)-new Date(a).setHours(12,0,0,0))/864e5);return [hm(b),k?`+${k} ngày`:'']};
let last={rs:[],p:null};
const run=rs=>rs.filter(r=>!r.stop.length);
const neeOf=rs=>nee(Object.fromEntries(run(rs).map(r=>[r.d.id,r.dose])));
function totals(rs){const a=run(rs),v=a.reduce((s,r)=>s+r.rate,0),n=neeOf(rs);
 return `<div class="tot">${n>0?`<span>Tổng vận mạch quy đổi noradrenalin <b>${fmt(Math.round(n*1000)/1000)}</b> mcg/kg/phút</span>`:''}<span>Dịch từ các bơm <b>${fmt(r1(v))}</b> mL/h, <b>${fmt(Math.round(v*24))}</b> mL/24 giờ</span><button type="button" data-a="log">Ghi vào nhật ký</button></div>`}
function insBox(r,p){const n=num(S.insN),k=perKg(r.d)?r.w.kg:1,cur=r.dose*k;let h='';
 if(n>=.5&&n<=80&&p.glu){const [v,t]=insAdjust(r.d.id==='inDK',n,p.glu,cur,r.w.kg);h=`<p class="big">${v===0?'Ngừng bơm':`${fmt(v)} IU/h`} <span class="u">(đang ${fmt(cur)})</span></p><p>${esc(t)}</p><button type="button" class="pri" data-a="ins" data-d="${r.d.id}" data-v="${v}">Áp dụng và ghi nhật ký</button>`}
 return `<div class="insb"><h3>Chỉnh theo đường huyết mới</h3><label for="insN">Đường huyết vừa đo <span class="u">mmol/L, lần trước ${fmt(p.glu)}, cách khoảng 1 giờ</span></label>${inp('insN',S.insN||'')}${h}</div>`}
function addLog(){const {rs,p}=last;if(!p.ok||!rs.length)return;rs.forEach(r=>{if(!r.stop.length)S.dose[r.d.id]??=r.dose}); // chốt liều đang chạy
 S.log=[...S.log,{t:new Date().getTime(),m:p.map,h:p.hr,g:S.glu,r:S.rass,x:rs.map(r=>`${r.d.name}: ${r.stop.length?'ngừng':`${fmt(r.dose)} ${r.d.unit} (${fmt(r.rate)} mL/h)`}`)}]}
const dt=t=>{const d=new Date(t);return `${hm(d)} ${d.getDate()}/${d.getMonth()+1}`};

function render(){
 const p=patient(S),sg=p.ok?suggest(p):{},ids=S.sel||Object.keys(sg);
 const rs=p.ok?DRUGS.filter(d=>ids.includes(d.id)).map(d=>rowOf(d,p)):[];last={rs,p};
 $('demo').hidden=!S.demo;$('new').textContent=undo?'Hoàn tác':'Bệnh nhân mới';
 put('fields',`<div class="grid">${FIELDS.map(([k,l,u,o,c])=>`<div class="${c||''}"><label for="${k}">${l} ${u?`<span class="u">${u}</span>`:''}</label>${o?`<select id="${k}">${opt(o,S[k])}</select>`:inp(k,S[k],`aria-invalid="${!!(p.err[k]&&String(S[k]).trim()!=='')}"`)}</div>`).join('')}</div>
 <details><summary>Chấm CPOT từng mục</summary>${CPOT.map(([l,o],i)=>`<label for="cp-${i}">${l}</label><select id="cp-${i}">${opt(o.map((x,v)=>[v,`${v} ${x}`]),S.cp[i])}</select>`).join('')}</details>
 <div class="cks">${CK.map(([k,l])=>`<label class="ck"><input type="checkbox" id="${k}"${S[k]?' checked':''}>${l}</label>`).join('')}</div>
 <ul class="er" role="alert">${Object.entries(p.err).filter(([k])=>String(S[k]).trim()!=='').map(([,e])=>`<li>${esc(e)}</li>`).join('')}</ul>
 <div class="calc"><span>MAP <b>${fmt(p.map)}</b></span><span>BMI <b>${fmt(Math.round(p.bmi*10)/10)}</b></span><span>CN lý tưởng <b>${fmt(Math.round(p.ibw))}</b> kg</span><span>ClCr <b>${fmt(Math.round(p.crcl))}</b> mL/ph</span>${p.glu?`<span>Glucose <b>${fmt(Math.round(p.glu*18))}</b> mg/dL</span>`:''}</div>`);
 // giá bơm
 const G=p.ok?general(p,rs):[];
 put('rack',!p.ok?`<div class="empty"><h2>Chưa đủ thông số</h2><p>${Object.values(p.err).map(esc).join('. ')}.</p></div>`:
 (rs.length?'':`<div class="empty"><h2>Chưa cần bơm nào</h2><p>Theo thông số hiện tại không có gợi ý. Chọn thuốc bên dưới nếu bạn muốn tính.</p></div>`)+
 rs.map(r=>{const {d,m}=r,ok=!r.stop.length;return `<article class="pump ${d.cls}"><div class="lab"><b>${d.name}</b><span>${fmt(m.amt*(d.mass==='mcg'&&m.amt<1?1000:1))} ${d.mass==='mcg'&&m.amt<1?'mcg':amu(d)}/${fmt(m.vol)} mL · ${fmt(m.conc)} ${cu(d)}</span></div>
 <div class="syr">${syringe(m,HEX[d.cls.slice(0,3)])}</div>
 <div class="ds"><button type="button" data-a="dn" data-d="${d.id}" aria-label="Giảm liều ${d.name}">−</button><input id="dose-${d.id}" inputmode="decimal" value="${fmt(r.dose,false)}" aria-label="Liều ${d.name}, ${d.unit}"><button type="button" data-a="up" data-d="${d.id}" aria-label="Tăng liều ${d.name}">+</button><span>${d.unit}</span><button type="button" class="rm" data-a="tg" data-d="${d.id}">Bỏ</button></div>
 <div class="lcd"><label for="rate-${d.id}">Tốc độ bơm</label><div ${ok?'hidden':''} class="no">Không ra tốc độ</div><input id="rate-${d.id}" inputmode="decimal" ${ok?'':'hidden'} value="${ok?fmt(r.rate,false):''}"><small>${ok?`mL/h · ${m.vol/r.rate>(d.life||24)?`thay bơm sau ${d.life||24} giờ`:`hết sau ${fmt(Math.round(m.vol/r.rate*10)/10)} giờ`}`:'Xem lý do bên dưới'}</small></div>
 <ul class="ms">${r.stop.map(x=>`<li class="st">${esc(x)}</li>`).join('')}${r.warn.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></article>`}).join('')+
 (G.length?`<ul class="ms" id="gen">${G.map(([s,t,a])=>`<li class="${s?'st':''}">${esc(t)}${a?` <button type="button" data-a="tg" data-d="${a}">Thêm vasopressin</button>`:''}</li>`).join('')}</ul>`:'')+(rs.length?totals(rs):''));
 put('pick',`<div class="fh"><h2>Chọn thuốc</h2>${S.sel?'<button type="button" data-a="auto">Về gợi ý tự động</button>':''}</div>${Object.keys(GN).map(g=>`<div class="pg"><b>${GN[g]}</b><div>${DRUGS.filter(d=>d.g===g).map(d=>`<button type="button" class="chip ${d.cls}" data-a="tg" data-d="${d.id}" aria-pressed="${ids.includes(d.id)}"${p.ok?'':' disabled'}>${d.name}</button>`).join('')}</div></div>`).join('')}
 <ul class="why">${Object.entries(sg).map(([k,v])=>`<li><b>Gợi ý ${DRUGS.find(d=>d.id===k).name.replace(/^(?!Actrapid)./,c=>c.toLowerCase())}:</b> ${esc(v)}</li>`).join('')}</ul>`);
 // chi tiết
 put('detail',rs.length?rs.map(r=>{const {d,m,w}=r,o=mixes[mk(d)],cap=Math.min(d.hi,d.cap?d.cap(p):d.hi);
  const pts=d.pts.filter(v=>v<=cap+1e-9),mx=pts.at(-1);
  return `<article class="det ${d.cls}"><div class="lab"><b>${d.name}</b><span>${GN[d.g]}</span></div><div class="cols">
 <div><h3>Pha thuốc</h3><ol>${mixSteps(r).map(x=>`<li>${esc(x)}</li>`).join('')}</ol><p class="note">${esc(d.mixNote)} Bơm đã pha dùng tối đa ${d.life||24} giờ.</p>${r.stop.length||!r.rate?'':`<p><b>Cho 24 giờ:</b> ${sup(r)}.</p>`}
 <details><summary>Đổi hàm lượng ống, dung môi, thể tích</summary><div class="grid"><div class="w3"><label for="amp-${d.id}">Loại ống tại khoa</label><select id="amp-${d.id}">${opt(d.amps.map((a,i)=>[i,ampT(d,a)]),m.amp)}</select></div>
 <div class="w3"><label for="solv-${d.id}">Dung môi</label><select id="solv-${d.id}">${opt(d.solv.map(x=>[x,x]),m.solv)}</select></div>${d.neat?'':`<div><label for="amt-${d.id}">Thuốc <span class="u">${amu(d)}</span></label>${inp('amt-'+d.id,o?.amt!=null?o.amtS:fmt(m.amt,false))}</div>`}
 <div><label for="vol-${d.id}">Thể tích <span class="u">mL</span></label>${inp('vol-'+d.id,o?.vol!=null?o.volS:fmt(m.vol,false))}</div>${o?`<div><button type="button" data-a="mix0" data-d="${d.id}">Mặc định</button></div>`:''}</div></details>${o?'<p class="note"><b>Đang dùng công thức bạn đã sửa trên máy này.</b></p>':''}</div>
 <div><h3>Liều và tốc độ</h3>${r.stop.length?`<p class="er">${esc(r.stop.join(' '))}</p>`:`<p class="big">${fmt(r.dose)} ${d.unit} → ${fmt(r.rate)} mL/h</p><p class="note">${esc(formula(r))}, làm tròn ${fmt(r.rate)}.${perKg(d)?` Dùng ${WN[w.m]}.`:''}</p>`}<p>${esc(r.why)}</p>${d.bolus&&!r.stop.length?`<p>Liều đầu nếu cần: ${esc(d.bolus(p,w.kg))}.</p>`:''}
 ${m.bad||r.stop.some(x=>!/Vượt trần|Nhập liều/.test(x))?'':`<div class="steps" aria-label="Bảng liều và tốc độ, ${d.unit}"><span class="u">${d.unit} và mL/h</span>${pts.map(v=>`<button type="button" data-a="set" data-d="${d.id}" data-v="${v}" class="${Math.abs(v-r.dose)<1e-6?'on':''}"><span>${fmt(v)}</span><i style="width:${v/mx*100}%"></i><span>${fmt(r1(rateOf(d,v,w.kg,m.conc)))} mL/h</span></button>`).join('')}</div>`}
 ${d.ins&&!isNaN(p.glu)?insBox(r,p):''}<h3>Chỉnh liều</h3><p>${esc(d.titr)} ${m.bad?'':`Mỗi ${fmt(d.stepT)} ${d.unit} bằng ${fmt(r1(rateOf(d,d.stepT,w.kg,m.conc)))} mL/h.`}</p><h3>Giảm và ngừng</h3><p>${esc(d.stop)}</p></div>
 <div><h3>Theo dõi</h3><ul>${d.mon.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h3>Cận lâm sàng</h3><ul>${d.labs.map(k=>`<li>${LABS[k][0]}</li>`).join('')}</ul></div></div></article>`}).join(''):'<p class="note">Nhập đủ thông số và chọn thuốc để xem cách pha.</p>');
 // mốc
 if(document.activeElement!==$('t0'))$('t0').value=hm(t0());
 put('time',rs.length?`<div class="tl">${timeline(rs).map(([t,e])=>{const [h,k]=at(t);return `<div class="tr"><div><b>${h}</b><span>${el(t)}${k&&t<1440?' · hôm sau':''}</span></div><div class="ev">${e.map(([,id,n,c,x])=>`<label class="ck"><input type="checkbox" id="ck-${id}"${S.done[id]?' checked':''}><span class="${S.done[id]?'dn':''}"><span class="tag ${c}">${n}</span>${esc(x)}${S.done[id]?` <b>Đã làm ${S.done[id]}</b>`:''}</span></label>`).join('')}</div></div>`}).join('')}</div>`:'<p class="note">Chưa có thuốc nào.</p>');
 put('chk',CHECKLIST.map((x,i)=>`<label class="ck"><input type="checkbox" id="ck-k${i}"${S.done['k'+i]?' checked':''}><span>${esc(x)}${S.done['k'+i]?` <b>${S.done['k'+i]}</b>`:''}</span></label>`).join(''));
 const rq=RESCUE.filter(([i])=>rs.some(r=>i.includes(r.d.id)));
 put('resc',rq.length?rq.map(([,n,x])=>`<div><dt>${n}</dt><dd>${esc(x)}</dd></div>`).join(''):'<div><dd>Chưa có thuốc nào.</dd></div>');
 put('log',S.log.length?`<table><thead><tr><th>Giờ</th><th>Người bệnh</th><th>Các bơm</th><th></th></tr></thead><tbody>${S.log.map((l,i)=>`<tr><td>${dt(l.t)}</td><td>MAP ${l.m}, mạch ${l.h}${l.r!==''?`, RASS ${esc(l.r)}`:''}${l.g?`, glucose ${esc(l.g)}`:''}</td><td>${l.x.map(esc).join('<br>')}</td><td><button type="button" data-a="del" data-v="${i}">Xóa</button></td></tr>`).join('')}</tbody></table>`:'<p class="note">Chưa ghi lần nào. Mỗi lần chỉnh liều, bấm "Ghi vào nhật ký" dưới các bơm. Liều đã ghi được giữ nguyên khi bạn cập nhật xét nghiệm.</p>');
 // xét nghiệm
 const lb=Object.keys(LABS).filter(k=>rs.some(r=>r.d.labs.includes(k)));
 put('labs',lb.length?`<table><thead><tr><th>Xét nghiệm</th><th>Để xem gì</th><th>Khi nào</th><th>Vì thuốc</th></tr></thead><tbody>${lb.map(k=>`<tr>${LABS[k].map(x=>`<td>${esc(x)}</td>`).join('')}<td>${rs.filter(r=>r.d.labs.includes(k)).map(r=>r.d.name).join(', ')}</td></tr>`).join('')}</tbody></table>`:'<p class="note">Chưa có thuốc nào.</p>');
 $('copy').disabled=!rs.length;save(SS,'btd-ca',S);window.claude?.hot?.snapshot(()=>S)}

function text(){const {rs,p}=last,L=[`${S.demo?'CA VÍ DỤ. ':''}Bơm tiêm điện, bắt đầu ${hm(t0())}`,`${S.bed?`Giường ${S.bed}. `:''}${p.age} tuổi, ${p.sex==='f'?'nữ':'nam'}, ${fmt(p.kg)} kg, HA ${p.sbp}/${p.dbp} (MAP ${p.map}, đích ${p.goal}), mạch ${p.hr}`,''];
 rs.forEach((r,i)=>{L.push(`${i+1}. ${r.d.name.toUpperCase()}`);if(r.stop.length)L.push(`   KHÔNG RA TỐC ĐỘ: ${r.stop.join(' ')}`);else L.push(`   Liều: ${fmt(r.dose)} ${r.d.unit}. Tốc độ: ${fmt(r.rate)} mL/h`,`   Pha: ${mixSteps(r).slice(0,2).join(' ')} Nồng độ ${fmt(r.m.conc)} ${cu(r.d)}`,`   Chỉnh: ${r.d.titr}`,`   Cho 24 giờ: ${sup(r)}`);
  r.warn.forEach(w=>L.push('   Lưu ý: '+w));L.push(`   Theo dõi: ${r.d.mon.join('; ')}`)});
 if(neeOf(rs))L.push('',`Tổng vận mạch quy đổi noradrenalin: ${fmt(Math.round(neeOf(rs)*1000)/1000)} mcg/kg/phút`);
 if(S.log.length)L.push('','NHẬT KÝ',...S.log.map(l=>`${dt(l.t)} MAP ${l.m}, mạch ${l.h}${l.g?`, glucose ${l.g}`:''}: ${l.x.join('; ')}`));
 const G=general(p,rs);if(G.length)L.push('','LƯU Ý CHUNG',...G.map(g=>'- '+g[1]));
 L.push('','MỐC THEO DÕI',...timeline(rs).flatMap(([t,e])=>e.map(x=>`${at(t).filter(Boolean).join(' ')} (${el(t)}) ${x[2]}: ${x[4]}`)),'','CẬN LÂM SÀNG',...Object.keys(LABS).filter(k=>rs.some(r=>r.d.labs.includes(k))).map(k=>`- ${LABS[k][0]}: ${LABS[k][2]}`),'','Công cụ hỗ trợ tính. Cần hai người kiểm tra trước khi truyền.');return L.join('\n')}

const edit=()=>{undo=null};
document.addEventListener('input',e=>{const t=e.target,i=t.id;if(!i||i==='out')return;const [a,d]=i.split('-');
 if(i==='t0'){if(t.value)S.t0=t.value}
 else if(a==='ck'){if(t.checked)S.done[d]=hm(new Date());else delete S.done[d]}
 else if(a==='dose'){S.dose[d]=num(t.value)||0}
 else if(a==='rate'){const r=last.rs.find(r=>r.d.id===d);S.dose[d]=doseOf(r.d,num(t.value)||0,r.w.kg,r.m.conc)}
 else if(['amp','solv','amt','vol'].includes(a)){const q=mk(DRUGS.find(x=>x.id===d)),m=mixes[q]={...mixes[q]};if(a==='solv')m.solv=t.value;else if(a==='amp')m.amp=+t.value;else{m[a]=num(t.value)||0;m[a+'S']=t.value}save(LS,'btd-mix',mixes)}
 else if(a==='cp'){S.cp[d]=+t.value;S.cpot=String(S.cp.reduce((x,y)=>x+y,0))}
 else if(i==='insN'||i==='bed')S[i]=t.value.slice(0,20);
 else if(i in LIM||['sex','shock','wmode','dm'].includes(i))S[i]=t.value;
 else if(CK.some(c=>c[0]===i))S[i]=t.checked;else return;
 edit();render()});
document.addEventListener('focusout',e=>{if(/^(dose|rate|amt|vol|cp)-/.test(e.target.id))setTimeout(render)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const {a,d,v}=b.dataset,r=last.rs.find(r=>r.d.id===d);
 if(a==='up'||a==='dn'){const s=r.d.step,n=a==='up'?Math.floor(r.dose/s+1e-6)+1:Math.ceil(r.dose/s-1e-6)-1;S.dose[d]=+Math.max(s,n*s).toFixed(4)}
 if(a==='set')S.dose[d]=+v;
 if(a==='log')addLog();
 if(a==='del')S.log=S.log.filter((_,i)=>i!==+v);
 if(a==='ins'){S.dose[d]=+v/(perKg(r.d)?r.w.kg:1);S.glu=S.insN;S.insN='';render();addLog()}
 if(a==='auto')S.sel=null;
 if(a==='mix0'){delete mixes[mk(r.d)];save(LS,'btd-mix',mixes)}
 if(a==='tg'){if(!last.p.ok)return;const cur=S.sel||last.rs.map(r=>r.d.id);if(cur.includes(d)){S.sel=cur.filter(x=>x!==d);delete S.dose[d]}else S.sel=[...cur,d]}
 edit();render()});
$('new').onclick=()=>{if(undo){S=undo;undo=null}else{undo=S;S=structuredClone(BLANK);$('out').hidden=true}$('copied').textContent='';render();if(undo)$('age').focus()};
$('now').onclick=()=>{S.t0=hm(new Date());render()};
$('nhap').onsubmit=e=>e.preventDefault();
$('copy').onclick=async()=>{const t=text();try{await navigator.clipboard.writeText(t);$('copied').textContent='Đã chép. Dán vào hồ sơ hoặc tin nhắn.'}catch{$('out').hidden=false;$('out').value=t;$('out').select();$('copied').textContent='Trình duyệt chặn chép tự động. Chép từ ô bên dưới.'}};
$('print').hidden=self!==top;$('print').onclick=()=>window.print();
document.querySelector('a[href="#nguon"]').onclick=()=>{$('nguon').open=true};
$('srcs').innerHTML=`<li><a href="https://www.sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026">Surviving Sepsis Campaign 2026, SCCM: MAP đích, noradrenalin, vasopressin, adrenalin, dobutamin</a></li><li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10389095/">Bảng liều và cách pha vận mạch trong 50 mL; hydrocortison khi ≥ 0,25 mcg/kg/phút</a></li><li><a href="https://thuvienphapluat.vn/van-ban/the-thao-y-te/thong-tu-51-2017-tt-byt-huong-dan-phong-chan-doan-va-xu-tri-phan-ve-320095.aspx">Phản vệ: Thông tư 51/2017/TT-BYT</a></li><li>Insulin: <a href="https://www.medicines.org.uk/emc/product/3849/smpc">nhãn Actrapid</a>, <a href="https://www.sccm.org/clinical-resources/guidelines/guidelines/guidelines-on-glycemic-control-for-critically-ill">SCCM 2024 về đường huyết ở ICU</a>, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11343900/">đồng thuận DKA và HHS 2024</a></li><li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9854213/">Quy đổi noradrenalin, Kotani 2023</a></li><li>Nhãn FDA (DailyMed): <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=109aa5e6-4e42-4131-97b0-f24d3a4cb4e8">noradrenalin</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1e8ebac1-5b32-47f9-a930-86a98a24dccc">adrenalin</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0ab267f4-9ec9-44fd-8521-f975074667d9">vasopressin</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6b17b98b-e06d-42ed-925f-69aa2699dead">dobutamin</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=08f23f6e-150d-45ea-098e-f2edf64c21a1">dopamin</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4e489fab-75bc-4514-9bf2-85b8ed08a1b0">milrinon</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1cc9ba6e-fa1b-405e-9de8-720c567b2a73">midazolam</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=28d7ba00-f824-4e55-139a-03f509c099db">propofol</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8b4c8696-e23e-4c51-a4d2-babab5bd945a">remifentanil</a></li><li>Nhãn Anh (eMC): <a href="https://www.medicines.org.uk/emc/product/13154/smpc">dexmedetomidin</a>, <a href="https://www.medicines.org.uk/emc/product/14261/smpc">remifentanil</a>, <a href="https://www.medicines.org.uk/emc/product/15152/smpc">propofol</a>, <a href="https://www.medicines.org.uk/emc/product/2852/smpc">fentanyl</a>, <a href="https://www.medicines.org.uk/emc/product/5008/smpc">morphin</a></li><li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2391266/">Tổng quan opioid ở ICU</a>: tốc độ fentanyl, midazolam đã dùng trong nghiên cứu</li>`;
const start=d=>{S={...structuredClone(BLANK),...(d?.dose?d:load(SS,'btd-ca')||structuredClone(DEMO))};render()};
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);
setInterval(()=>{if(!S.t0&&!/^(INPUT|SELECT)$/.test(document.activeElement?.nodeName))render()},30000);
}
