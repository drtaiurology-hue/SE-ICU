{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const TABS=[['bom','Bơm'],['cach-pha','Cách pha'],['theo-doi','Theo dõi'],['an-toan','An toàn'],['nhat-ky','Nhật ký']];
const DEMO={demo:1,tab:'bom',fg:'ng',pg:'',htn:'none',mode:'icu',preg:'no',rrt:'no',ecmo:false,bed:'',glu:'14,2',dm:'none',cp:[1,1,1,1],log:[],age:'62',sex:'m',kg:'60',cm:'165',sbp:'82',dbp:'45',hr:'108',goal:'65',lac:'4,2',k:'3,9',cre:'110',shock:'nk',rass:'1',rassT:'-1',cpot:'4',tube:true,cvc:true,wmode:'auto',sel:null,dose:{},done:{},t0:null};
const BLANK={tab:'bom',fg:'ng',pg:'',gu:'mmol',htn:'none',mode:'icu',preg:'no',rrt:'no',ecmo:false,bed:'',glu:'',dm:'none',cp:[0,0,0,0],log:[],age:'',sex:'m',kg:'',cm:'',sbp:'',dbp:'',hr:'',goal:'65',lac:'',k:'',cre:'',shock:'none',rass:'',rassT:'-1',cpot:'',tube:false,cvc:false,wmode:'auto',sel:null,dose:{},done:{},t0:null};
const load=(st,k)=>{try{return JSON.parse(st().getItem(k))}catch{return null}},save=(st,k,v)=>{try{st().setItem(k,JSON.stringify(v))}catch{}};
const SS=()=>sessionStorage,LS=()=>localStorage;
let S,mixes=load(LS,'btd-mix')||{},undo=null;
const RASS=[[4,'Hung hăng'],[3,'Rất kích động'],[2,'Kích động'],[1,'Bồn chồn'],[0,'Tỉnh, yên'],[-1,'Lơ mơ'],[-2,'An thần nhẹ'],[-3,'An thần vừa'],[-4,'An thần sâu'],[-5,'Không đánh thức được']].map(([v,l])=>[String(v),`${v>0?'+':v<0?'−':''}${Math.abs(v)} ${l}`]);
const CPOT=[['Nét mặt',['Thư giãn','Căng','Nhăn nhó']],['Cử động',['Không cử động','Tự vệ','Vật vã']],['Trương lực cơ',['Mềm','Căng cứng','Rất căng']],['Theo máy thở hoặc phát âm',['Hợp tác, nói bình thường','Ho, than thở','Chống máy, kêu khóc']]];
const FIELDS=[['bed','Giường','mã'],['age','Tuổi','năm'],['sex','Giới',0,[['m','Nam'],['f','Nữ']]],['kg','Cân nặng','kg'],['cm','Chiều cao','cm'],['hr','Mạch','lần/phút'],['sbp','HA tâm thu','mmHg'],['dbp','HA tâm trương','mmHg'],['goal','MAP đích','mmHg'],['htn','Bệnh cảnh tăng huyết áp',0,[['none','Không'],['con','Cơn tăng huyết áp'],['stroke','Đột quỵ'],['aorta','Bóc tách động mạch chủ'],['acs','Hội chứng vành cấp, phù phổi cấp'],['tsg','Tiền sản giật']],'w3'],['lac','Lactat','mmol/L'],['k','Kali','mmol/L'],['cre','Creatinin','µmol/L'],['glu','Glucose','mmol/L'],['preg','Thai kỳ, cho con bú',0,[['no','Không'],['yes','Đang có thai'],['bf','Đang cho con bú']],'w2'],['rrt','Lọc máu',0,RRTM,'w2'],
 ['dm','Biến chứng tăng đường huyết',0,[['none','Không có DKA, HHS'],['dka','Toan ceton (DKA)'],['hhs','Tăng thẩm thấu (HHS)']],'w2'],['cpot','CPOT','0–8'],['rass','RASS hiện tại',0,[['','Chưa chấm'],...RASS],'w2'],
 ['rassT','RASS đích',0,RASS.slice(3),'w3'],
 ['shock','Loại sốc',0,[['nk','Nhiễm khuẩn'],['tim','Tim'],['pv','Phản vệ'],['mau','Mất máu'],['tk','Thần kinh, giãn mạch'],['none','Không sốc']],'w3'],['wmode','Cân nặng để tính liều',0,[['auto','Tự động (BMI ≥ 30 thì hiệu chỉnh)'],['abw','Cân nặng thực'],['ibw','Cân nặng lý tưởng'],['adj','Cân nặng hiệu chỉnh']],'w3']];
const WARD=new Set(['bed','age','sex','kg','cm','hr','sbp','dbp','goal','htn','k','cre','glu','preg','rrt']); // chế độ khoa phòng chỉ hỏi bấy nhiêu
const CK=[['tube','Đã đặt nội khí quản'],['ecmo','Đang chạy ECMO'],['cvc','Có catheter trung tâm'],['liver','Suy gan nặng'],['egg','Dị ứng trứng, đậu nành'],['block','Block AV cao độ, nhịp chậm'],['lvot','Tắc đường ra thất trái, hẹp chủ nặng'],['pde5','Đang dùng thuốc cường dương (PDE5)'],['icp','Tăng áp lực nội sọ'],['maoi','Dùng IMAO trong 14 ngày']];
const HTNN={con:'cơn tăng huyết áp',stroke:'đột quỵ',aorta:'bóc tách động mạch chủ',acs:'hội chứng vành cấp hoặc phù phổi cấp',tsg:'tiền sản giật'};
const GN={vm:'Vận mạch',sk:'Sản khoa',ha:'Hạ áp',gd:'Giảm đau',at:'An thần',dh:'Insulin'};
// Màu theo nhóm, thang từ đỏ (vận mạch) nhạt dần tới gần trắng (đường huyết)
const CG={vm:'g1',sk:'g2',ha:'g3',gd:'g4',at:'g5',dh:'g6'},cg=d=>CG[d.g]||'g6';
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
const rrtName=k=>{const s=RRTM.find(([x])=>x===k)[1];return s.charAt(0).toLowerCase()+s.slice(1)};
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
const spRow=(lab,[k,x],on)=>`<div class="sp k-${k}${on?' on':''}"><b>${lab}</b> <span class="tag2">${KIND[k][0]}</span><p>${esc(x)}</p></div>`;
function spBox(d,p){
 const q=mk(d),rows=[];
 if(PREG[q])rows.push(['Thai kỳ',PREG[q],p.preg]);
 if(LACT[q])rows.push(['Cho con bú',LACT[q],p.bf]);
 if(RRTD[q])rows.push(['Lọc máu',RRTD[q],p.rrt!=='no']);
 if(ECMOD[q])rows.push(['ECMO',['care',ECMOD[q]],p.ecmo]);
 if(!rows.length)return '';
 const on=rows.filter(r=>r[2]),off=rows.filter(r=>!r[2]);
 return `<h3>Tình huống đặc biệt</h3>${on.map(r=>spRow(...r)).join('')}${off.length?`<details class="spd"><summary>${on.length?'Các tình huống khác':'Thai kỳ, cho con bú, lọc máu, ECMO'}</summary>${off.map(r=>spRow(...r)).join('')}</details>`:''}`}
const GU=[['mmol','mmol/L'],['mg','mg/dL']];
const GU0=()=>load(LS,'btd-gu')==='mg'?'mg':'mmol';          // thói quen của khoa, nhớ giữa các ca
const fOne=([k,l,u,o,c])=>k==='glu'
 ? `<div class="${c||''} gluf w2"><label for="glu">${l}</label><div class="gin">${inp('glu',S.glu,`aria-invalid="${!!(last.p.err.glu&&String(S.glu).trim()!=='')}"`)}<select id="gu" aria-label="Đơn vị đường huyết">${opt(GU,S.gu||'mmol')}</select></div></div>`
 : `<div class="${c||''}"><label for="${k}">${l} ${u?`<span class="u">${u}</span>`:''}</label>${o?`<select id="${k}">${opt(o,S[k])}</select>`:inp(k,S[k],`aria-invalid="${!!(last.p.err[k]&&String(S[k]).trim()!=='')}"`)}</div>`;
const sup=r=>{const s=supply(r.d,r.m,r.rate);return `${s.n} bơm, ${s.amp} ${r.d.ins?'lọ':r.d.vial||'ống'} ${ampT(r.d,r.m.a)}`};
const formula=r=>`${fmt(r.dose)} ${r.d.unit}${perKg(r.d)?` × ${fmt(r.w.kg)} kg`:''}${hourly(r.d)>1?' × 60 phút':''} ÷ ${fmt(r.m.conc)} ${cu(r.d)} = ${fmt(r.raw)} mL/h`;
function syringe(m,c){
 const f=Math.min(1,m.vol/50),x=8+f*220;let t='';
 for(let i=0;i<=50;i+=5)t+=`<path d="M${8+i*4.4} 8v${i%10?6:11}" stroke="#17101d" stroke-width="1.2"/>`;
 return `<svg viewBox="0 0 330 46" preserveAspectRatio="xMinYMid meet" role="img" aria-label="Bơm tiêm chứa ${fmt(m.vol)} mL"><path d="M0 21h8v4H0z" fill="#8d8197"/><rect x="8" y="7" width="232" height="32" rx="4" fill="#f4f0f7" stroke="#6d6078" stroke-width="1.5"/><rect x="9" y="8" width="${x-9}" height="30" rx="3" fill="${c}" opacity=".6"/><rect x="${x}" y="8" width="9" height="30" rx="2" fill="#2a2033"/><rect x="${x+9}" y="19" width="${Math.max(20,300-x)}" height="8" fill="#b7aac2" stroke="#6d6078"/><rect x="308" y="9" width="9" height="28" rx="3" fill="#8d8197"/>${t}</svg>`}
const HEX={g1:'#e8604a',g2:'#f0836c',g3:'#f5a28e',g4:'#f9bfb1',g5:'#fcdad1',g6:'#fdeee9'};

function general(p,rs){
 const L=[],has=i=>rs.find(r=>r.d.id===i),dv=i=>has(i)?.dose||0,vm=rs.filter(r=>r.d.g==='vm'),ha=rs.filter(r=>r.d.g==='ha'&&!r.stop.length);
 if(p.map<p.goal&&!vm.length)L.push([1,`MAP ${p.map} dưới đích ${p.goal} mà chưa chọn thuốc vận mạch.`]);
 if(p.htn&&p.htn!=='none'&&isFinite(p.map)&&p.map<65)L.push([1,`Đã chọn bệnh cảnh ${HTNN[p.htn]} nhưng MAP chỉ ${fmt(p.map)}, dưới 65. Hai điều này không đi với nhau: người bệnh đang tụt áp chứ không phải đang cần hạ áp.${p.htn==='aorta'?' Bóc tách động mạch chủ mà tụt áp thường là vỡ ra ngoài, chèn ép tim hoặc hở van động mạch chủ cấp: hồi sức và gọi ngoại lồng ngực ngay, không truyền thuốc hạ áp.':''} Phần mềm đã khóa toàn bộ thuốc hạ áp.`]);
 if(p.htn&&p.htn!=='none'&&['tim','pv'].includes(p.shock))L.push([1,`Đã chọn cùng lúc bệnh cảnh ${HTNN[p.htn]} và ${p.shock==='tim'?'sốc tim':'sốc phản vệ'}. Hai bệnh cảnh này kéo huyết áp về hai hướng ngược nhau; xem lại xem bức tranh nào đúng trước khi chạy bơm.`]);
 if(ha.length&&vm.length)L.push([1,'Đang chạy cả thuốc hạ áp và thuốc vận mạch. Xem lại chỉ định: hai nhóm này kéo ngược nhau, thường chỉ nên giữ một.']);
 if(ha.length)L.push([1,'Giờ đầu không nên hạ quá 25% MAP ban đầu, trừ bóc tách động mạch chủ thì hạ nhanh hơn, đích HATT 100–120 mmHg và tần số tim dưới 60 trong khoảng 20 phút. Hai con số này lấy từ hướng dẫn điều trị, không có trên nhãn thuốc.']);
 if(ha.length&&p.htn==='tsg')L.push([0,'Tiền sản giật: magie sulfat dự phòng co giật là việc riêng, thuốc hạ áp không thay được. Báo sản khoa và sơ sinh.']);
 if(ha.length&&p.htn==='stroke')L.push([0,'Đột quỵ: đích huyết áp khác nhau giữa nhồi máu, nhồi máu có tiêu sợi huyết và xuất huyết não. Chốt đích với thần kinh trước khi truyền.']);
 if(p.shock==='mau')L.push([1,'Sốc mất máu: cầm máu và truyền máu là điều trị chính. Vận mạch chỉ là tạm thời.']);
 if(p.shock==='pv')L.push([1,'Phản vệ: tiêm bắp adrenalin và truyền dịch trước, bơm tiêm điện sau.']);
 if(p.shock==='nk'&&vm.length)L.push([0,'Sốc nhiễm khuẩn: bù dịch tinh thể, cấy máu và kháng sinh sớm song song với vận mạch.']);
 if(p.shock==='nk'&&p.age>=65)L.push([0,'Từ 65 tuổi, SSC 2026 gợi ý MAP đích ban đầu 60–65 mmHg.']);
 if(dv('nora')>=.25&&!has('vaso'))L.push([0,'Noradrenalin ≥ 0,25 mcg/kg/phút: xét thêm vasopressin 0,03 IU/phút thay vì chỉ tăng liều.','vaso']);
 if(has('vaso')&&!has('nora'))L.push([0,'Vasopressin nên dùng thêm vào noradrenalin, không dùng đơn độc.']);
 if(p.k<3.5&&vm.length)L.push([0,`Kali ${fmt(p.k)}: bù kali, catecholamin làm giảm kali thêm và dễ loạn nhịp.`]);
 if(p.k>=6)L.push([1,`Kali ${fmt(p.k)}: xử trí tăng kali ngay, làm ECG.`]);
 if(p.k>=6.5)L.push([1,'Kali ≥ 6,5: calci tĩnh mạch nếu ECG đổi; Actrapid 10 IU kèm glucose 25 g trong 15–30 phút, theo dõi đường huyết 6 giờ. Đây là liều riêng, không lấy từ bơm đang chạy.']);
 if(p.glu<4)L.push([1,`Đường huyết ${gtxt(p.glu,p.gu)}: glucose 30% 50 mL tĩnh mạch ngay, đo lại sau 15 phút.`]);
 if(p.glu>=10&&!has('insu')&&!has('inDK'))L.push([0,`Đường huyết ${gtxt(p.glu,p.gu)}: xét truyền Actrapid khi từ ${gtxt(10,p.gu)} trở lên, hai lần liên tiếp.`]);
 if(has('insu')&&has('inDK'))L.push([1,'Đang chọn hai bơm Actrapid: chỉ giữ một.']);
 if(has('adre')&&(has('insu')||has('inDK')))L.push([0,'Adrenalin làm tăng đường huyết: khi giảm adrenalin phải giảm insulin theo.']);
 {const nw=rs.filter(r=>['adj','ibw'].includes(r.d.wt)).map(r=>r.d.name);
  if(isNaN(p.bmi)&&nw.length)L.push([1,`Chưa nhập chiều cao. ${nw.join(', ')} theo nhãn phải tính liều bằng cân nặng lý tưởng hoặc hiệu chỉnh, nhưng không có chiều cao thì phần mềm đành tính theo cân nặng thực ${fmt(p.kg)} kg. Người thừa cân sẽ bị quá liều theo cách này.`]);
  else if(isNaN(p.bmi)&&p.kg>=80)L.push([0,'Chưa có chiều cao: không kiểm tra được béo phì.']);}
 if(p.lac>=2)L.push([0,`Lactat ${fmt(p.lac)}: đo lại sau 2 giờ.`]);
 if(['fent','morp','remi'].filter(has).length>1)L.push([1,'Đang chọn hai opioid cùng lúc: chỉ giữ một.']);
 if(['prop','mida','dexm'].filter(has).length>1)L.push([0,'Hai thuốc an thần cùng lúc: cộng dồn tụt huyết áp và ức chế hô hấp, giảm liều từng thuốc.']);
 if(vm.length&&rs.length>vm.length)L.push([0,'Vận mạch chạy nòng riêng. Không tiêm bolus hoặc tráng dây qua đường vận mạch.']);

 if(p.preg)L.push([1,'Đang có thai: nằm nghiêng trái để đỡ chèn tĩnh mạch chủ dưới, theo dõi tim thai, báo sản khoa và sơ sinh sớm. Xem mục Tình huống đặc biệt của từng thuốc ở tab Cách pha.']);
 if(p.bf)L.push([0,'Đang cho con bú: người mẹ nằm hồi sức thì thường không cho bú trực tiếp. Vắt sữa đều để giữ nguồn sữa, bỏ hay giữ sữa thì theo từng thuốc ở tab Cách pha, và hỏi sơ sinh trước khi cho bú lại.']);
 if(p.rrt!=='no')L.push([0,`Đang lọc máu: ${rrtName(p.rrt)}. Tụt huyết áp hay xảy ra lúc bắt đầu buổi lọc và khi rút dịch nhanh. Xem mục Tình huống đặc biệt của từng thuốc.${p.rrt==='pd'?' Bảng nguồn không có cột lọc màng bụng: phần mềm dùng dòng thận nhân tạo, là mức thải thuốc nhiều hơn, nên đây là ước tính thận trọng.':''}`]);
 if(p.ecmo)L.push([0,'Đang chạy ECMO: vòng ECMO hút mất thuốc tan trong mỡ (fentanyl, propofol, midazolam, dexmedetomidin) nên nhu cầu liều thường cao hơn và rất thay đổi. Chỉnh theo RASS và CPOT, đừng tính theo cân nặng rồi để yên.']);
 if(S.mode==='ward'&&vm.length)L.push([1,'Đang ở chế độ Khoa phòng mà có vận mạch: cần theo dõi mạch và huyết áp liên tục, báo hồi sức và xét chuyển ICU.']);
 return L}

function timeline(rs){
 const ev=[];for(const g in MARKS){const n=rs.filter(r=>r.d.g===g);if(n.length)MARKS[g].forEach(([t,x])=>ev.push([t,g+t,GN[g],cg(n[0].d),x]))}
 rs.forEach(({d})=>d.tl.forEach(([t,x])=>ev.push([t,d.id+t,d.name,cg(d),x])));
 const m=new Map();ev.sort((a,b)=>a[0]-b[0]).forEach(e=>m.set(e[0],[...(m.get(e[0])||[]),e]));return [...m]}
const hm=t=>`${String(t.getHours()).padStart(2,'0')}:${String(t.getMinutes()).padStart(2,'0')}`;
const t0=()=>{const n=new Date();if(S.t0){const [h,m]=S.t0.split(':');n.setHours(+h,+m,0,0)}return n};
const el=t=>!t?'Bắt đầu':t<60?`+${t} phút`:t<1440?`+${t/60} giờ`:`+${t/1440} ngày`;
const dayTag=(k,t)=>k&&t<1440?(k===1?'hôm sau':`sau ${k} ngày`):'';   // mốc từ 1 ngày đã tự ghi +N ngày
const at=t=>{const a=t0(),b=new Date(a.getTime()+t*6e4),k=Math.round((new Date(b).setHours(12,0,0,0)-new Date(a).setHours(12,0,0,0))/864e5);return [hm(b),k]};                              // k: lệch bao nhiêu ngày lịch, 0 là cùng ngày
let last={rs:[],p:null};
const run=rs=>rs.filter(r=>!r.stop.length);
const neeOf=rs=>nee(Object.fromEntries(run(rs).map(r=>[r.d.id,r.dose])));
function totals(rs){const a=run(rs),v=a.reduce((s,r)=>s+r.rate,0),n=neeOf(rs);
 return `<div class="tot">${n>0?`<span>Tổng vận mạch quy đổi noradrenalin <b>${fmt(Math.round(n*1000)/1000)}</b> mcg/kg/phút</span>`:''}<span>Dịch từ các bơm <b>${fmt(r1(v))}</b> mL/h, <b>${fmt(Math.round(v*24))}</b> mL/24 giờ</span><button type="button" data-a="log">Ghi vào nhật ký</button></div>`}
function insBox(r,p){const n=num(S.insN),k=perKg(r.d)?r.w.kg:1,cur=r.dose*k;let h='';
 const mm=p.gu==='mg'?n/18:n;                         // người dùng gõ theo đơn vị của họ, lõi vẫn tính mmol/L
 if(mm>=.5&&mm<=80&&p.glu){const [v,t]=insAdjust(r.d.id==='inDK',mm,p.glu,cur,r.w.kg,p.gu);h=`<p class="big">${v===0?'Ngừng bơm':`${fmt(v)} IU/h`} <span class="u">(đang ${fmt(cur)})</span></p><p>${esc(t)}</p><button type="button" class="pri" data-a="ins" data-d="${r.d.id}" data-v="${v}">Áp dụng và ghi nhật ký</button>`}
 return `<div class="insb"><h3>Chỉnh theo đường huyết mới</h3><label for="insN">Đường huyết vừa đo <span class="u">${gUn(p.gu)}, lần trước ${fmt(gOut(p.glu,p.gu))}, cách khoảng 1 giờ</span></label>${inp('insN',S.insN||'')}${h}</div>`}
function addLog(){const {rs,p}=last;if(!p.ok||!rs.length)return;rs.forEach(r=>{if(!r.stop.length)S.dose[r.d.id]??=r.dose}); // chốt liều đang chạy
 S.log=[...S.log,{t:new Date().getTime(),m:p.map,h:p.hr,g:isNaN(p.glu)?'':String(p.glu),gu:p.gu,r:S.rass,   // đường huyết luôn lưu mmol/L, hiện lại theo đơn vị đang chọn
  v:rs.map(r=>({i:r.d.id,n:r.d.name,c:r.d.cls,u:r.d.unit,q:r.stop.length?0:r.dose,ml:r.stop.length?0:r.rate,off:r.stop.length>0}))}]}
/* ---- biểu đồ nhật ký: mỗi thuốc một ô riêng vì đơn vị khác nhau ---- */
const CHC={tea:'var(--c-tea)',grn:'var(--c-grn)',vio:'var(--c-vio)',blu:'var(--c-blu)',yel:'var(--c-yel)',ora:'var(--c-ora)',pnk:'var(--c-pnk)'};
let CH=null;
const lx=l=>l.v?l.v.map(o=>`${o.n}: ${o.off?'ngừng':`${fmt(o.q)} ${o.u} (${fmt(o.ml)} mL/h)`}`):(l.x||[]);
function series(){
 const G=S.log,out=[],pick=f=>G.map(l=>{const x=f(l);return x!=null&&x!==''&&isFinite(x)?+x:null});   // isFinite(null) là true nên phải loại null trước
 const add=(n,u,v,ref,rn)=>{if(v.some(x=>x!=null))out.push({n,u,c:'var(--pri)',v,ref,rn})};
 add('MAP','mmHg',pick(l=>l.m),num(S.goal)||null,'Đích');
 add('Mạch','lần/phút',pick(l=>l.h));
 add('Glucose',gUn(last.p.gu),pick(l=>{const v=num(l.g);return isNaN(v)?null:gOut(v,last.p.gu)}));
 const ids=[],meta={};
 G.forEach(l=>(l.v||[]).forEach(o=>{if(!ids.includes(o.i))ids.push(o.i);meta[o.i]=o}));
 ids.forEach(i=>{const first=G.findIndex(l=>(l.v||[]).some(o=>o.i===i));
  out.push({n:meta[i].n,u:meta[i].u,c:CHC[meta[i].c]||'var(--c-vio)',step:1,
   // trước lần đầu xuất hiện thì để trống: chưa chạy khác với chạy liều 0
   v:G.map((l,j)=>{if(j<first)return null;const o=(l.v||[]).find(o=>o.i===i);return o?(o.off?0:o.q):0})})});
 return out}
const ax1=v=>fmt(Math.abs(v)>=10?Math.round(v):Math.abs(v)>=1?Math.round(v*10)/10:Math.abs(v)>=.1?Math.round(v*100)/100:Math.round(v*1000)/1000);
function chart(){
 const n=S.log.length,ser=n?series():[];if(!ser.length){CH=null;return ''}
 const W=Math.max(330,Math.min(1120,$('log').clientWidth||780));
 const L=52,R=96,TH=24,PH=50,PG=12,XH=22,x0=L,x1=W-R,iw=x1-x0;
 const ts=S.log.map(l=>+l.t),tA=Math.min(...ts),tB=Math.max(...ts),span=isFinite(tB-tA)?tB-tA:0;
 // đặt điểm theo thời gian thật, để khoảng cách trên trục đúng bằng khoảng cách ngoài đời
 const xs=S.log.map((l,i)=>Math.round((n===1?x0+iw/2:span>0?x0+(l.t-tA)/span*iw:x0+i*iw/(n-1))*10)/10);
 const H=ser.length*(TH+PH+PG)+XH;
 CH={W,H,xs,x0,x1,top:0,bot:H-XH};
 let g='';
 ser.forEach((s,k)=>{
  const top=k*(TH+PH+PG)+TH,bot=top+PH,vals=s.v.filter(v=>v!=null);
  let lo=s.step?0:Math.min(...vals),hi=Math.max(...vals);
  if(s.ref!=null&&isFinite(s.ref)){lo=Math.min(lo,s.ref);hi=Math.max(hi,s.ref)}
  if(!isFinite(lo))lo=0;if(!isFinite(hi))hi=lo+1;
  if(hi===lo)hi=lo+(Math.abs(lo)*.2||1);
  const pad=(hi-lo)*(s.step?.24:.2);hi+=pad;if(!s.step)lo=Math.max(s.step?0:lo-pad,0);
  const Y=v=>Math.round((bot-(v-lo)/(hi-lo)*PH)*10)/10;
  let d='',gap=true,fx=null,lv=null,li=null;
  s.v.forEach((v,i)=>{if(v==null){gap=true;return}
   const X=xs[i];if(gap){d+=`M${X} ${Y(v)}`;gap=false;if(fx==null)fx=X}
   else d+=s.step?`H${X}V${Y(v)}`:`L${X} ${Y(v)}`;lv=v;li=i});
  if(s.step&&lv!=null&&n>0)d+=`H${x1}`;                       // liều đang chạy kéo tới mép phải
  g+=`<text x="${x0}" y="${top-7}" class="cn">${esc(s.n)} <tspan class="cu">${esc(s.u)}</tspan></text>`
   +`<line x1="${x0}" y1="${bot}" x2="${x1}" y2="${bot}" class="cx"/>`
   +`<text x="${x0-6}" y="${top+9}" class="cy">${ax1(hi)}</text>`
   +`<text x="${x0-6}" y="${bot}" class="cy">${ax1(lo)}</text>`;
  if(s.step&&d)g+=`<path d="${d}L${x1} ${bot}L${fx} ${bot}Z" fill="${s.c}" opacity=".1"/>`;
  if(s.ref!=null&&isFinite(s.ref)&&s.ref>=lo&&s.ref<=hi)
   {const ry=Y(s.ref);g+=`<line x1="${x0}" y1="${ry}" x2="${x1}" y2="${ry}" class="cr"/><text x="${x0+iw/2}" y="${ry-top<14?ry+14:ry-6}" class="cy" text-anchor="middle">${esc(s.rn)} ${fmt(s.ref)}</text>`}
  if(d)g+=`<path d="${d}" fill="none" stroke="${s.c}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
  if(n<=20)s.v.forEach((v,i)=>{if(v!=null)g+=`<circle cx="${xs[i]}" cy="${Y(v)}" r="4" fill="${s.c}" class="cd"/>`});
  else if(li!=null)g+=`<circle cx="${xs[li]}" cy="${Y(lv)}" r="4" fill="${s.c}" class="cd"/>`;
  if(lv!=null)g+=`<text x="${x1+7}" y="${Y(lv)+4}" class="ce">${fmt(lv)}</text>`});
 let ax='',lastX=xs[0];const keep=S.log.map((_,i)=>i===0||i===n-1);
 for(let i=1;i<n-1;i++)if(xs[i]-lastX>=78&&xs[n-1]-xs[i]>=78){keep[i]=true;lastX=xs[i]}
 S.log.forEach((l,i)=>{if(!keep[i])return;
  ax+=`<text x="${xs[i]}" y="${H-6}" class="cy" text-anchor="${n===1?'middle':i===0?'start':i===n-1?'end':'middle'}">${dt(l.t).slice(0,5)}</text>`});
 ax+=`<text x="${x1}" y="${H-6}" class="cy" style="display:none"></text>`;
 return `<div id="chartwrap" class="cw"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Biểu đồ ${ser.length} chỉ số theo thời gian, ${n} lần ghi. Số liệu đầy đủ ở bảng bên dưới.">${g}${ax}<line id="xh" y1="0" y2="${H-XH}" class="ch" style="display:none"/></svg><div id="tip" class="tip" hidden></div></div>`}
function wireChart(){
 const w=$('chartwrap');if(!w||!CH)return;
 const move=e=>{const r=w.getBoundingClientRect(),x=(e.clientX-r.left)*CH.W/r.width;
  let i=0,b=1e9;CH.xs.forEach((v,k)=>{const d=Math.abs(v-x);if(d<b){b=d;i=k}});
  const l=S.log[i],xh=$('xh'),t=$('tip');if(!l)return;
  xh.setAttribute('x1',CH.xs[i]);xh.setAttribute('x2',CH.xs[i]);xh.style.display='';
  t.hidden=false;t.innerHTML=`<b>${dt(l.t)}</b>MAP ${fmt(l.m)}, mạch ${fmt(l.h)}${l.g?`, glucose ${gtxt(num(l.g),last.p.gu)}`:''}<br>${lx(l).map(esc).join('<br>')}`;
  const px=CH.xs[i]*r.width/CH.W;t.style.left=Math.round(Math.min(Math.max(px,0),r.width-t.offsetWidth))+'px'};
 w.onpointermove=move;w.onpointerdown=move;
 w.onpointerleave=()=>{$('xh').style.display='none';$('tip').hidden=true}}

const dt=t=>{const d=new Date(t);return `${hm(d)} ${d.getDate()}/${d.getMonth()+1}`};

function render(){
 const p=patient(S),sg=p.ok?suggest(p):{};
 /* Thuốc đã chốt liều là thuốc ĐANG CHẠY trên người bệnh: không được biến mất chỉ vì thông số
    đã về ngưỡng. Insulin hạ đường huyết xuống dưới 10 là thuốc đang làm đúng việc của nó, chứ
    không phải hết chỉ định. Trước đây thẻ thuốc, ô chỉnh liều và cả nút ghi nhật ký cùng biến mất.
    Khi người dùng tự chọn thuốc (S.sel) thì danh sách của họ là trên hết, kể cả để bỏ thuốc ra. */
 const onDrug=i=>DRUGS.some(d=>d.id===i),running=Object.keys(S.dose).filter(onDrug);
 const ids=S.sel||[...new Set([...Object.keys(sg),...running])];
 const rs=p.ok?DRUGS.filter(d=>ids.includes(d.id)).map(d=>rowOf(d,p)):[];last={rs,p};
 $('demo').hidden=!S.demo;$('new').textContent=undo?'Hoàn tác':'Bệnh nhân mới';
 const ward=S.mode==='ward';let FS=ward?FIELDS.filter(f=>WARD.has(f[0])):FIELDS;
 if(S.sex!=='f')FS=FS.filter(f=>f[0]!=='preg');   // thai kỳ chỉ hỏi khi người bệnh là nữ
 const fGrid=l=>`<div class="grid">${l.map(fOne).join('')}</div>`;
 const GRPS=[['ng','Người bệnh',['bed','age','sex','kg','cm','wmode']],['hd','Huyết động',['hr','sbp','dbp','goal','shock','htn']],
  ['xn','Xét nghiệm',['lac','k','cre','glu','dm']],['at','An thần, đau',['cpot','rass','rassT']],
  ['tt','Tình huống đặc biệt',['preg','rrt']],['cc','Tình trạng và tiền căn',[]]];
 const gs=GRPS.map(([k,l,ks])=>[k,l,FS.filter(f=>ks.includes(f[0]))]).filter(([k,,fs])=>fs.length||k==='cc');
 if(!gs.some(g=>g[0]===S.fg))S.fg=gs[0][0];
 const nOn=k=>k==='tt'?(S.sex==='f'&&S.preg!=='no'?1:0)+(S.rrt!=='no'?1:0)+(S.ecmo?1:0):k==='cc'?CK.filter(([c])=>c!=='ecmo'&&S[c]).length:0;
 const nEr=fs=>fs.some(f=>p.err[f[0]]&&String(S[f[0]]).trim()!=='');
 const fBody=k=>k==='cc'?`<div class="cks">${CK.filter(([c])=>c!=='ecmo').map(([c,l])=>`<label class="ck"><input type="checkbox" id="${c}"${S[c]?' checked':''}>${l}</label>`).join('')}</div>`
  :`${fGrid(gs.find(g=>g[0]===k)[2])}${k==='at'?`<details><summary>Chấm CPOT từng mục</summary>${CPOT.map(([l,o],i)=>`<label for="cp-${i}">${l}</label><select id="cp-${i}">${opt(o.map((x,v)=>[v,`${v} ${x}`]),S.cp[i])}</select>`).join('')}</details>`:''}${k==='tt'?`<div class="cks spk"><label class="ck"><input type="checkbox" id="ecmo"${S.ecmo?' checked':''}>Đang chạy ECMO</label></div>`:''}`;
 put('fields',`<div class="seg" role="group" aria-label="Chế độ nhập">${[['ward','Khoa phòng'],['icu','ICU']].map(([k,l])=>`<button type="button" data-a="mode" data-v="${k}" aria-pressed="${S.mode===k}">${l}</button>`).join('')}</div>
 <p class="note">${ward?'Bản rút gọn cho khoa phòng thường. Chuyển sang ICU để nhập lactat, RASS, CPOT, loại sốc và cách chọn cân nặng.':'Bản đầy đủ cho hồi sức.'}</p>
 <div class="tabs sub scroll" role="tablist" aria-label="Nhóm thông số">${gs.map(([k,l,fs])=>`<button type="button" role="tab" data-fg="${k}" aria-selected="${S.fg===k}">${l}${nEr(fs)?'<i class="dt er" title="Có ô nhập sai"></i>':nOn(k)?`<i class="dt n">${nOn(k)}</i>`:''}</button>`).join('')}</div>
 <div class="fgb">${fBody(S.fg)}</div>
 <ul class="er" role="alert">${Object.entries(p.err).filter(([k])=>String(S[k]).trim()!==''&&(!ward||WARD.has(k))).map(([,e])=>`<li>${esc(e)}</li>`).join('')}</ul>
 ${psum(p)}<div class="calc"><span>MAP <b>${fmt(p.map)}</b> mmHg</span><span>BMI <b>${fmt(Math.round(p.bmi*10)/10)}</b></span><span>Cân nặng lý tưởng <b>${fmt(Math.round(p.ibw))}</b> kg</span><span>Thanh thải creatinin <b>${fmt(Math.round(p.crcl))}</b> mL/phút</span>${p.glu?`<span>Đường huyết quy đổi <b>${p.gu==='mg'?fmt(p.glu):fmt(Math.round(p.glu*18))}</b> ${p.gu==='mg'?'mmol/L':'mg/dL'}</span>`:''}</div>`);
 // giá bơm
 const G=p.ok?general(p,rs):[];
 put('rack',!p.ok?`<div class="empty"><h2>Chưa đủ thông số</h2><p>${Object.values(p.err).map(esc).join('. ')}.</p></div>`:
 (rs.length?'':`<div class="empty"><h2>Chưa cần bơm nào</h2><p>Theo thông số hiện tại không có gợi ý. Chọn thuốc bên dưới nếu bạn muốn tính.</p></div>`)+
 rs.map(r=>{const {d,m}=r,ok=!r.stop.length;return `<article class="pump ${cg(d)}"><div class="lab"><b>${d.name}</b><span>${fmt(m.amt*(d.mass==='mcg'&&m.amt<1?1000:d.mass==='g'?.001:1))} ${d.mass==='mcg'&&m.amt<1?'mcg':d.mass==='g'?'g':amu(d)}/${fmt(m.vol)} mL · ${fmt(m.conc)} ${cu(d)}</span></div>
 <div class="syr">${syringe(m,HEX[cg(d)])}</div>
 <div class="ds"><button type="button" data-a="dn" data-d="${d.id}" aria-label="Giảm liều ${d.name}">−</button><input id="dose-${d.id}" inputmode="decimal" value="${fmt(r.dose,false)}" aria-label="Liều ${d.name}, ${d.unit}"><button type="button" data-a="up" data-d="${d.id}" aria-label="Tăng liều ${d.name}">+</button><span>${d.unit}</span><button type="button" class="rm" data-a="tg" data-d="${d.id}">Bỏ</button></div>
 <div class="lcd"><label for="rate-${d.id}">Tốc độ bơm</label><div ${ok?'hidden':''} class="no">Không ra tốc độ</div><input id="rate-${d.id}" inputmode="decimal" ${ok?'':'hidden'} value="${ok?fmt(r.rate,false):''}"><small>${ok?`mL/h · ${m.vol/r.rate>(d.life||24)?`thay bơm sau ${d.life||24} giờ`:`hết sau ${fmt(Math.round(m.vol/r.rate*10)/10)} giờ`}`:'Xem lý do bên dưới'}</small></div>
 <ul class="ms">${r.stop.map(x=>`<li class="st">${esc(x)}</li>`).join('')}${r.warn.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></article>`}).join('')+
 (G.length?`<ul class="ms" id="gen">${G.map(([s,t,a])=>`<li class="${s?'st':''}">${esc(t)}${a?` <button type="button" data-a="tg" data-d="${a}">Thêm vasopressin</button>`:''}</li>`).join('')}</ul>`:'')+(rs.length?totals(rs):''));
 put('pick',`<div class="fh"><h2>Chọn thuốc</h2>${S.sel?'<button type="button" data-a="auto">Về gợi ý tự động</button>':''}</div>${Object.keys(GN).map(g=>{const ds=DRUGS.filter(d=>d.g===g),n=ds.filter(d=>ids.includes(d.id)).length,op=S.pg===g;return `<div class="pg ${CG[g]}${op?' op':''}"><button type="button" class="pgh" data-pg="${g}" aria-expanded="${op}"><b>${GN[g]}</b>${n?`<i class="dt n">${n}</i>`:''}<span class="ar" aria-hidden="true"></span></button>${op?`<div class="pgb">${ds.map(d=>`<button type="button" class="chip" data-a="tg" data-d="${d.id}" aria-pressed="${ids.includes(d.id)}"${p.ok?'':' disabled'}>${d.name}</button>`).join('')}</div>`:''}</div>`}).join('')}
 <ul class="why">${Object.entries(sg).map(([k,v])=>`<li><b>Gợi ý ${DRUGS.find(d=>d.id===k).name.replace(/^(?!Actrapid)./,c=>c.toLowerCase())}:</b> ${esc(v)}</li>`).join('')}</ul>`);
 // chi tiết
 put('detail',rs.length?rs.map(r=>{const {d,m,w}=r,o=mixes[mk(d)],cap=Math.min(d.hi,d.cap?d.cap(p):d.hi);
  const pts=d.pts.filter(v=>v<=cap+1e-9),mx=pts.at(-1);
  return `<article class="det ${cg(d)}"><div class="lab"><b>${d.name}</b><span>${GN[d.g]}</span></div><div class="cols">
 <div><h3>Pha thuốc</h3><ol>${mixSteps(r).map(x=>`<li>${esc(x)}</li>`).join('')}</ol><p class="note">${esc(d.mixNote)} Bơm đã pha dùng tối đa ${d.life||24} giờ.</p>${r.stop.length||!r.rate?'':`<p><b>Cho 24 giờ:</b> ${sup(r)}.</p>`}
 <details><summary>Đổi hàm lượng ống, dung môi, thể tích</summary><div class="grid"><div class="w3"><label for="amp-${d.id}">Loại ống tại khoa</label><select id="amp-${d.id}">${opt(d.amps.map((a,i)=>[i,ampT(d,a)]),m.amp)}</select></div>
 <div class="w3"><label for="solv-${d.id}">Dung môi</label><select id="solv-${d.id}">${opt(d.solv.map(x=>[x,x]),m.solv)}</select></div>${d.neat?'':`<div><label for="amt-${d.id}">Thuốc <span class="u">${amu(d)}</span></label>${inp('amt-'+d.id,o?.amt!=null?o.amtS:fmt(m.amt,false))}</div>`}
 <div><label for="vol-${d.id}">Thể tích <span class="u">mL</span></label>${inp('vol-'+d.id,o?.vol!=null?o.volS:fmt(m.vol,false))}</div>${o?`<div><button type="button" data-a="mix0" data-d="${d.id}">Mặc định</button></div>`:''}</div></details>${o?'<p class="note"><b>Đang dùng công thức bạn đã sửa trên máy này.</b></p>':''}</div>
 <div><h3>Liều và tốc độ</h3>${r.stop.length?`<p class="er">${esc(r.stop.join(' '))}</p>`:`<p class="big">${fmt(r.dose)} ${d.unit} → ${fmt(r.rate)} mL/h</p><p class="note">${esc(formula(r))}, làm tròn ${fmt(r.rate)}.${perKg(d)?` Dùng ${WN[w.m]}.`:''}</p>`}<p>${esc(r.why)}</p>${d.bolus&&!r.stop.length?`<p>Liều đầu nếu cần: ${esc(d.bolus(p,w.kg))}.</p>`:''}
 ${m.bad||r.stop.some(x=>!/Vượt trần|Nhập liều/.test(x))?'':`<div class="steps" aria-label="Bảng liều và tốc độ, ${d.unit}"><span class="u">${d.unit} và mL/h</span>${pts.map(v=>`<button type="button" data-a="set" data-d="${d.id}" data-v="${v}" class="${Math.abs(v-r.dose)<1e-6?'on':''}"><span>${fmt(v)}</span><i style="width:${v/mx*100}%"></i><span>${fmt(r1(rateOf(d,v,w.kg,m.conc)))} mL/h</span></button>`).join('')}</div>`}
 ${d.ins&&!isNaN(p.glu)?insBox(r,p):''}<h3>Chỉnh liều</h3><p>${esc(d.titr)} ${m.bad?'':`Mỗi ${fmt(d.stepT)} ${d.unit} bằng ${fmt(r1(rateOf(d,d.stepT,w.kg,m.conc)))} mL/h.`}</p><h3>Giảm và ngừng</h3><p>${esc(d.stop)}</p></div>
 <div>${spBox(d,p)}<h3>Theo dõi</h3><ul>${d.mon.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h3>Cận lâm sàng</h3><ul>${d.labs.map(k=>`<li>${LABS[k][0]}</li>`).join('')}</ul></div></div></article>`}).join(''):'<p class="note">Nhập đủ thông số và chọn thuốc để xem cách pha.</p>');
 // mốc
 if(document.activeElement!==$('t0'))$('t0').value=hm(t0());
 put('time',rs.length?`<div class="tl">${timeline(rs).map(([t,e])=>{const [h,k]=at(t);return `<div class="tr"><div><b>${h}</b><span>${el(t)}${dayTag(k,t)?' · '+dayTag(k,t):''}</span></div><div class="ev">${e.map(([,id,n,c,x])=>`<label class="ck"><input type="checkbox" id="ck-${id}"${S.done[id]?' checked':''}><span class="${S.done[id]?'dn':''}"><span class="tag ${c}">${n}</span>${esc(x)}${S.done[id]?` <b>Đã làm ${S.done[id]}</b>`:''}</span></label>`).join('')}</div></div>`}).join('')}</div>`:'<p class="note">Chưa có thuốc nào.</p>');
 put('chk',CHECKLIST.map((x,i)=>`<label class="ck"><input type="checkbox" id="ck-k${i}"${S.done['k'+i]?' checked':''}><span>${esc(x)}${S.done['k'+i]?` <b>${S.done['k'+i]}</b>`:''}</span></label>`).join(''));
 const rq=RESCUE.filter(([i])=>rs.some(r=>i.includes(r.d.id)));
 put('resc',rq.length?rq.map(([,n,x])=>`<div><dt>${esc(gsub(n,last.p.gu))}</dt><dd>${esc(gsub(x,last.p.gu))}</dd></div>`).join(''):'<div><dd>Chưa có thuốc nào.</dd></div>');
 put('log',S.log.length?`${chart()}<h3>Bảng chi tiết</h3><table><thead><tr><th>Giờ</th><th>Người bệnh</th><th>Các bơm</th><th></th></tr></thead><tbody>${S.log.map((l,i)=>`<tr><td>${dt(l.t)}</td><td>MAP ${l.m}, mạch ${l.h}${l.r!==''?`, RASS ${esc(l.r)}`:''}${l.g?`, glucose ${gtxt(num(l.g),last.p.gu)}`:''}</td><td>${lx(l).map(esc).join('<br>')}</td><td><button type="button" data-a="del" data-v="${i}">Xóa</button></td></tr>`).join('')}</tbody></table>`:'<p class="note">Chưa ghi lần nào. Mỗi lần chỉnh liều, bấm "Ghi vào nhật ký" dưới các bơm. Liều đã ghi được giữ nguyên khi bạn cập nhật xét nghiệm.</p>');
 // xét nghiệm
 const lb=Object.keys(LABS).filter(k=>rs.some(r=>r.d.labs.includes(k)));
 put('labs',lb.length?`<table><thead><tr><th>Xét nghiệm</th><th>Để xem gì</th><th>Khi nào</th><th>Vì thuốc</th></tr></thead><tbody>${lb.map(k=>`<tr>${LABS[k].map(x=>`<td>${esc(x)}</td>`).join('')}<td>${rs.filter(r=>r.d.labs.includes(k)).map(r=>r.d.name).join(', ')}</td></tr>`).join('')}</tbody></table>`:'<p class="note">Chưa có thuốc nào.</p>');
 wireChart();
 const lock=rs.filter(r=>r.stop.length).length;   // bơm bị khóa: hiện số đỏ trên tab Bơm
 TABS.forEach(([k,l])=>{const b=$('t-'+k);if(b)b.innerHTML=esc(l)+(k==='bom'&&lock?` <b>${lock}</b>`:'')});
 $('copy').disabled=!rs.length;save(SS,'btd-ca',S);window.claude?.hot?.snapshot(()=>S)}

/* tóm tắt mọi thông số đã nhập, chỉ hiện trên bản in: tờ giấy rời khỏi máy phải mang theo
   dữ liệu đã dùng để tính liều, nhất là cân nặng */
/* Số bản phải khớp với ?v= trong index.html, nếu lệch là trang đang chạy mã cũ trong bộ nhớ đệm */
const BUILD='2026-12-31.3';
(()=>{const s=[...document.scripts].find(x=>/app\.js/.test(x.src||'')),m=(s?.src||'').match(/[?&]v=([^&]+)/);
 const el=document.getElementById('build');if(el)el.textContent='Bản '+BUILD;
 if(m&&m[1]!==BUILD)console.warn('Trang đang chạy mã cũ trong bộ nhớ đệm: '+m[1]+' so với '+BUILD)})();

function psum(p){
 const out=[];
 for(const f of FIELDS){const [k,lab,unit,opts]=f,v=S[k];
  if(v===''||v==null)continue;
  const show=opts?(opts.find(o=>o[0]===v)||[])[1]:v;
  if(show==null||show===''||/^Không/.test(String(show)))continue;   // bỏ các lựa chọn phủ định cho đỡ rối
  const u=k==='glu'?' '+gUn(S.gu)                                    // đường huyết theo đơn vị người dùng đang nhập, không phải đơn vị tĩnh
   :unit&&typeof unit==='string'&&k!=='bed'?' '+esc(unit):'';        // "mã" ở ô Giường là chữ gợi ý, không phải đơn vị
  out.push(`${esc(lab)}: <b>${esc(String(show))}${u}</b>`)}
 for(const [k,lab] of CK)if(S[k])out.push(esc(lab));
 if(!out.length)return '';
 return `<div class="psum"><h3>Thông số đã nhập (${S.mode==='ward'?'khoa phòng':'ICU'})</h3><p>${out.join(' · ')}</p></div>`}

function text(){const {rs,p}=last,L=[`${S.demo?'CA VÍ DỤ. ':''}Bơm tiêm điện (${S.mode==='ward'?'khoa phòng':'ICU'}), bắt đầu ${hm(t0())}`,`${S.bed?`Giường ${S.bed}. `:''}${p.age} tuổi, ${p.sex==='f'?'nữ':'nam'}, ${fmt(p.kg)} kg, HA ${p.sbp}/${p.dbp} (MAP ${p.map}, đích ${p.goal}), mạch ${p.hr}`,
  ...(p.preg||p.bf||p.rrt!=='no'||p.ecmo?[`Tình huống: ${[p.preg&&'đang có thai',p.bf&&'đang cho con bú',p.rrt!=='no'&&rrtName(p.rrt),p.ecmo&&'đang chạy ECMO'].filter(Boolean).join(', ')}`]:[]),''];
 rs.forEach((r,i)=>{L.push(`${i+1}. ${r.d.name.toUpperCase()}`);if(r.stop.length)L.push(`   KHÔNG RA TỐC ĐỘ: ${r.stop.join(' ')}`);else L.push(`   Liều: ${fmt(r.dose)} ${r.d.unit}. Tốc độ: ${fmt(r.rate)} mL/h`,`   Pha: ${mixSteps(r).slice(0,2).join(' ')} Nồng độ ${fmt(r.m.conc)} ${cu(r.d)}`,`   Chỉnh: ${r.d.titr}`,`   Cho 24 giờ: ${sup(r)}`);
  r.warn.forEach(w=>L.push('   Lưu ý: '+w));L.push(`   Theo dõi: ${r.d.mon.join('; ')}`)});
 if(neeOf(rs))L.push('',`Tổng vận mạch quy đổi noradrenalin: ${fmt(Math.round(neeOf(rs)*1000)/1000)} mcg/kg/phút`);
 if(S.log.length)L.push('','NHẬT KÝ',...S.log.map(l=>`${dt(l.t)} MAP ${l.m}, mạch ${l.h}${l.g?`, glucose ${gtxt(num(l.g),p.gu)}`:''}: ${lx(l).join('; ')}`));
 const G=general(p,rs);if(G.length)L.push('','LƯU Ý CHUNG',...G.map(g=>'- '+g[1]));
 L.push('','MỐC THEO DÕI',...timeline(rs).flatMap(([t,e])=>e.map(x=>`${[at(t)[0],dayTag(at(t)[1],t)].filter(Boolean).join(' ')} (${el(t)}) ${x[2]}: ${x[4]}`)),'','CẬN LÂM SÀNG',...Object.keys(LABS).filter(k=>rs.some(r=>r.d.labs.includes(k))).map(k=>`- ${LABS[k][0]}: ${LABS[k][2]}`),
  // bản chép là thứ dán vào hồ sơ: phải có cả phần kiểm tra trước khi chạy và cách xử trí biến cố
  '','KIỂM TRA TRƯỚC KHI CHẠY BƠM',...CHECKLIST.map((x,i)=>`${S.done['k'+i]?'[x]':'[ ]'} ${x}${S.done['k'+i]?' — '+S.done['k'+i]:''}`),
  ...(()=>{const rq=RESCUE.filter(([i])=>rs.some(r=>i.includes(r.d.id)));
   return rq.length?['','XỬ TRÍ NHANH KHI CÓ BIẾN CỐ',...rq.map(([,n,x])=>`- ${gsub(n,p.gu)}: ${gsub(x,p.gu)}`)]:[]})(),'','Công cụ hỗ trợ tính, chưa được hội đồng chuyên môn thẩm định. Dược lâm sàng và trưởng khoa cần duyệt bảng liều và công thức pha theo hàm lượng ống thuốc tại bệnh viện. Cần hai người kiểm tra trước khi truyền. Không dùng cho trẻ em.');return L.join('\n')}

const edit=()=>{undo=null};
document.addEventListener('input',e=>{const t=e.target,i=t.id;if(!i||i==='out')return;const [a,d]=i.split('-');
 if(i==='t0'){if(t.value)S.t0=t.value}
 else if(a==='ck'){if(t.checked)S.done[d]=hm(new Date());else delete S.done[d]}
 else if(a==='dose'){S.dose[d]=num(t.value)||0}
 else if(a==='rate'){const r=last.rs.find(r=>r.d.id===d);S.dose[d]=doseOf(r.d,num(t.value)||0,r.w.kg,r.m.conc)}
 else if(['amp','solv','amt','vol'].includes(a)){const q=mk(DRUGS.find(x=>x.id===d)),m=mixes[q]={...mixes[q]};if(a==='solv')m.solv=t.value;else if(a==='amp')m.amp=+t.value;else{m[a]=num(t.value)||0;m[a+'S']=t.value}save(LS,'btd-mix',mixes)}
 else if(a==='cp'){S.cp[d]=+t.value;S.cpot=String(S.cp.reduce((x,y)=>x+y,0))}
 else if(i==='gu'){const old=S.gu==='mg'?'mg':'mmol',nw=t.value==='mg'?'mg':'mmol';
  if(old!==nw){const cv=s=>{const v=num(s);return isNaN(v)?(s||''):String(nw==='mg'?Math.round(v*18):Math.round(v/18*10)/10)};
   S.glu=cv(S.glu);S.insN=cv(S.insN)}
  S.gu=nw;save(LS,'btd-gu',nw);
  // morph không ghi đè ô đang được gõ, nên phải tự đặt lại, kẻo số trên màn hình lệch với số thật
  queueMicrotask(()=>{for(const id of ['glu','insN']){const el=$(id);if(el&&el.value!==(S[id]||''))el.value=S[id]||''}})}
 else if(i==='insN'||i==='bed')S[i]=t.value.slice(0,20);
 else if(i in LIM||['sex','shock','wmode','dm','preg','rrt','htn'].includes(i))S[i]=t.value;
 else if(CK.some(c=>c[0]===i))S[i]=t.checked;else return;
 edit();render()});
document.addEventListener('focusout',e=>{if(/^(dose|rate|amt|vol|cp)-/.test(e.target.id))setTimeout(render)});
document.addEventListener('click',e=>{const g=e.target.closest('[data-fg]');if(g){S.fg=g.dataset.fg;render();return}
 const q=e.target.closest('[data-pg]');if(q){S.pg=S.pg===q.dataset.pg?'':q.dataset.pg;render();return}
 const b=e.target.closest('[data-a]');if(!b)return;const {a,d,v}=b.dataset,r=last.rs.find(r=>r.d.id===d);
 if(a==='up'||a==='dn'){const s=r.d.step,n=a==='up'?Math.floor(r.dose/s+1e-6)+1:Math.ceil(r.dose/s-1e-6)-1;S.dose[d]=+Math.max(s,n*s).toFixed(4)}
 if(a==='set')S.dose[d]=+v;
 if(a==='log')addLog();
 if(a==='del')S.log=S.log.filter((_,i)=>i!==+v);
 if(a==='ins'){S.dose[d]=+v/(perKg(r.d)?r.w.kg:1);S.glu=S.insN;S.insN='';render();addLog()}
 if(a==='auto')S.sel=null;
 if(a==='mode')S.mode=v;
 if(a==='mix0'){delete mixes[mk(r.d)];save(LS,'btd-mix',mixes)}
 if(a==='tg'){if(!last.p.ok)return;const cur=S.sel||last.rs.map(r=>r.d.id);if(cur.includes(d)){S.sel=cur.filter(x=>x!==d);delete S.dose[d]}else S.sel=[...cur,d]}
 edit();render()});
$('new').onclick=()=>{if(undo){S=undo;undo=null}else{undo=S;S=structuredClone(BLANK);S.gu=GU0();$('out').hidden=true}$('copied').textContent='';render();if(undo)$('age').focus()};
$('now').onclick=()=>{S.t0=hm(new Date());render()};
$('nhap').onsubmit=e=>e.preventDefault();
$('copy').onclick=async()=>{const t=text();try{await navigator.clipboard.writeText(t);$('copied').textContent='Đã chép. Dán vào hồ sơ hoặc tin nhắn.'}catch{$('out').hidden=false;$('out').value=t;$('out').select();$('copied').textContent='Trình duyệt chặn chép tự động. Chép từ ô bên dưới.'}};
$('print').hidden=self!==top;$('print').onclick=()=>window.print();
$('tabs').innerHTML=TABS.map(([k,l])=>`<button type="button" role="tab" id="t-${k}" aria-controls="p-${k}" aria-selected="false" data-tab="${k}">${esc(l)}</button>`).join('');
function showTab(k,move){
 if(!TABS.some(([x])=>x===k))k='bom';
 S.tab=k;TABS.forEach(([x])=>{$('t-'+x).setAttribute('aria-selected',x===k);$('p-'+x).hidden=x!==k});
 if(move){$('t-'+k).scrollIntoView({block:'nearest',inline:'nearest'});if(scrollY>0)scrollTo(0,0)}
 if(S)render()}                       // vẽ lại để biểu đồ lấy đúng bề rộng tab
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(S)render()},150)});
addEventListener('hashchange',()=>showTab(location.hash.slice(1),true));
$('tabs').onclick=e=>{const k=e.target.closest('[data-tab]')?.dataset.tab;if(!k)return;location.hash=k;showTab(k,true)};
$('tabs').onkeydown=e=>{const i=TABS.findIndex(([k])=>k===S.tab),d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
 if(!d)return;e.preventDefault();const k=TABS[(i+d+TABS.length)%TABS.length][0];location.hash=k;showTab(k,true);$('t-'+k).focus()};
$('srcs').innerHTML=`<li><a href="https://www.sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026">Surviving Sepsis Campaign 2026, SCCM: MAP đích, noradrenalin, vasopressin, adrenalin, dobutamin</a></li><li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10389095/">Bảng liều và cách pha vận mạch trong 50 mL; hydrocortison khi ≥ 0,25 mcg/kg/phút</a></li><li><a href="https://thuvienphapluat.vn/van-ban/the-thao-y-te/thong-tu-51-2017-tt-byt-huong-dan-phong-chan-doan-va-xu-tri-phan-ve-320095.aspx">Phản vệ: Thông tư 51/2017/TT-BYT</a></li><li>Insulin: <a href="https://www.medicines.org.uk/emc/product/3849/smpc">nhãn Actrapid</a>, <a href="https://www.sccm.org/clinical-resources/guidelines/guidelines/guidelines-on-glycemic-control-for-critically-ill">SCCM 2024 về đường huyết ở ICU</a>, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11343900/">đồng thuận DKA và HHS 2024</a></li><li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9854213/">Quy đổi noradrenalin, Kotani 2023</a></li><li>Lọc máu: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12621395/">liều giảm đau và an thần khi lọc máu ở người bệnh nặng, 2025</a> (bảng IHD, PIRRT, CRRT)</li><li>ECMO: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12641797/">dùng thuốc ở người lớn chạy ECMO, 2025</a>, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12653448/">mức vòng ECMO hút thuốc, tổng quan thí nghiệm ngoài cơ thể</a></li><li>Thai kỳ và cho con bú: mục 8.1 và 8.2 của các nhãn FDA và nhãn Anh nêu trên; phân loại theo phần mềm Liều Thận (<a href="https://github.com/drtaiurology-hue/lieu-than">drtaiurology-hue/lieu-than</a>)</li><li>Nhãn FDA (DailyMed): <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=109aa5e6-4e42-4131-97b0-f24d3a4cb4e8">noradrenalin</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1e8ebac1-5b32-47f9-a930-86a98a24dccc">adrenalin</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0ab267f4-9ec9-44fd-8521-f975074667d9">vasopressin</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6b17b98b-e06d-42ed-925f-69aa2699dead">dobutamin</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=08f23f6e-150d-45ea-098e-f2edf64c21a1">dopamin</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4e489fab-75bc-4514-9bf2-85b8ed08a1b0">milrinon</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1cc9ba6e-fa1b-405e-9de8-720c567b2a73">midazolam</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=28d7ba00-f824-4e55-139a-03f509c099db">propofol</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8b4c8696-e23e-4c51-a4d2-babab5bd945a">remifentanil</a></li><li>Nhãn Anh (eMC): <a href="https://www.medicines.org.uk/emc/product/13154/smpc">dexmedetomidin</a>, <a href="https://www.medicines.org.uk/emc/product/14261/smpc">remifentanil</a>, <a href="https://www.medicines.org.uk/emc/product/15152/smpc">propofol</a>, <a href="https://www.medicines.org.uk/emc/product/2852/smpc">fentanyl</a>, <a href="https://www.medicines.org.uk/emc/product/5008/smpc">morphin</a></li><li>Hạ áp, nhãn FDA (DailyMed): <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0eb7d839-63d9-4b51-bf7b-4a8fde6339b5">nicardipin</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3de5231c-f5c0-4c9b-ac73-7cf051530a62">nitroglycerin</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5acf0836-93ff-4064-b888-3f560e8a558d">natri nitroprussiat</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=017023a9-00f0-4284-861f-a3634d4fdb17">esmolol</a>, <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8bae87a5-2137-467e-a1ad-79b2bc075e07">diltiazem</a>. Lấy từ các nhãn này: liều khởi đầu và trần, bậc chỉnh, chống chỉ định, giới hạn theo chức năng thận của nitroprussiat, cảnh báo cyanid, và mục 8.1, 8.2 về thai kỳ và cho con bú.</li><li>Magie sulfat sản khoa: <a href="https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=03ebeabb-8386-4af4-3086-bdf3c3fc4a5a">nhãn FDA Magnesium Sulfate in 5% Dextrose Injection</a>. Đây là nhãn kiểu mới, có sẵn mục liều cho dự phòng sản giật và cắt cơn sản giật: nạp 4–6 g trong 15 phút, duy trì 1–2 g/h, tổng 30–40 g trong 24 giờ, suy thận nặng hoặc nước tiểu dưới 0,5 mL/kg/h thì nạp 4 g, duy trì 1 g/h và không quá 20 g trong 48 giờ, không dùng quá 5 đến 7 ngày. Dấu ngộ độc và ngưỡng magie máu lấy ở mục Quá liều.</li><li>Urapidil: <a href="https://fachinfo.de/fi/pdf/001992/ebrantil-r-i-v-50-mg">Fachinformation Ebrantil i.v. 50 mg (Takeda, Đức)</a>. Thuốc này không có nhãn FDA vì Mỹ không cấp phép. Lấy từ đây: cách pha cho bơm tiêm điện (20 mL dung dịch tiêm thành 50 mL), nồng độ tối đa tương hợp 4 mg/mL, tốc độ khởi đầu 2 mg/phút, liều duy trì trung bình 9 mg/h, sơ đồ tiêm 25 mg rồi 50 mg, và mục 4.6 về thai kỳ và cho con bú.</li><li>Ngưỡng bắt đầu hạ áp mà phần mềm dùng để gợi ý thuốc, tất cả lấy từ hướng dẫn điều trị chứ không có trên nhãn thuốc, nên cần hội đồng chuyên môn duyệt trước khi dùng: bóc tách động mạch chủ HATT trên 120 (theo đích 100–120); tiền sản giật HATT từ 160 hoặc HATTr từ 110; cơn tăng huyết áp HATT từ 180 hoặc HATTr từ 120; đột quỵ HATT từ 180; hội chứng vành cấp HATT từ 110. Và một khóa chung: MAP dưới 65 thì phần mềm chặn mọi thuốc hạ áp.</li><li>Chưa có nguồn từ nhãn: mức <b>không hạ quá 25% MAP trong giờ đầu</b> và đích <b>HATT 100–120 mmHg, nhịp tim dưới 60</b> khi bóc tách động mạch chủ. Hai con số này lấy từ hướng dẫn điều trị tăng huyết áp, nhãn thuốc không nêu. Dược lâm sàng cần đối chiếu với phác đồ của bệnh viện.</li><li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5977944">Thoát mạch thuốc vận mạch: vasopressin không có thuốc giải riêng</a></li><li><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2391266/">Tổng quan opioid ở ICU</a>: tốc độ fentanyl, midazolam đã dùng trong nghiên cứu</li>`;
const start=d=>{S={...structuredClone(BLANK),...(d?.dose?d:load(SS,'btd-ca')||structuredClone(DEMO))};S.gu=S.gu||GU0();render()};
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data);
showTab(location.hash.slice(1)||S.tab);
setInterval(()=>{if(!S.t0&&!/^(INPUT|SELECT)$/.test(document.activeElement?.nodeName))render()},30000);
}
