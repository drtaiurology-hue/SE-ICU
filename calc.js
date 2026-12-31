/* Hàm tính thuần, không đụng giao diện */
const fmt=(n,g=true)=>!isFinite(n)?'—':n.toLocaleString('vi-VN',{maximumFractionDigits:n<1?3:n<10?2:1,useGrouping:g}).replace(/\./g,'\u00a0');
const num=s=>{s=String(s??'').trim().replace(',','.').replace(/[−–]/,'-');return /^-?\d*\.?\d+$|^-?\d+\.$/.test(s)?+s:NaN};
const snpCap=p=>p.rrt&&p.rrt!=='no'?1:p.crcl<30?3:10;
const milrCap=p=>{if(p.rrt&&p.rrt!=='no')return .2;const c=p.crcl;if(!(c<=50))return .75;for(const [k,v] of [[5,.2],[10,.23],[20,.28],[30,.33],[40,.38]])if(c<=k)return v;return .43};
/* giới hạn hợp lý của đầu vào: [nhãn, min, max, bắt buộc] */
const LIM={age:['Tuổi',18,110,1],kg:['Cân nặng',30,250,1],cm:['Chiều cao',120,220,0],sbp:['HA tâm thu',30,280,1],dbp:['HA tâm trương',10,180,1],hr:['Nhịp tim',20,250,1],
 lac:['Lactat',0,30,0],k:['Kali',1.5,9,0],cre:['Creatinin',15,2500,0],glu:['Đường huyết',.5,80,0],goal:['MAP đích',50,90,1],rass:['RASS hiện tại',-5,4,0],rassT:['RASS đích',-5,1,0],cpot:['CPOT',0,8,0]};
/* Đường huyết: mọi ngưỡng bên trong đều là mmol/L. Người dùng có thể nhập mg/dL
   (đường mao mạch hay dùng ở Việt Nam); quy đổi chỉ xảy ra ở lớp nhập và lớp hiện. */
const GMG=18;                                             // 1 mmol/L = 18 mg/dL, hệ số quy ước tại giường
const gOut=(v,gu)=>gu==='mg'?Math.round(v*GMG):v;         // mmol/L sang đơn vị người dùng chọn
const gUn=gu=>gu==='mg'?'mg/dL':'mmol/L';
const gtxt=(v,gu)=>`${fmt(gOut(v,gu))} ${gUn(gu)}`;
// {4} trong câu chữ nghĩa là 4 mmol/L, viết ra theo đơn vị người dùng đang chọn
const gsub=(s,gu)=>String(s).replace(/\{([\d.,]+)\}/g,(_,v)=>gtxt(num(v),gu));

function patient(s){
 const gu=s.gu==='mg'?'mg':'mmol';
 if(gu==='mg'){const g=num(s.glu);if(!isNaN(g))s={...s,glu:String(Math.round(g/GMG*1000)/1000)}}
 const p={...s,err:{},gu};
 for(const k in LIM){const [l,a,b,req]=LIM[k],v=num(s[k]);p[k]=v;
  if(String(s[k]??'').trim()===''){if(req)p.err[k]=`Chưa nhập ${l.toLowerCase().replace('ha ','HA ').replace('map','MAP')}`}
  else if(isNaN(v)||v<a||v>b)p.err[k]=k==='age'&&v<18?'Chỉ dùng cho người từ 18 tuổi':`${l} phải từ ${fmt(a)} đến ${fmt(b)}`;
  if(p.err[k])p[k]=NaN}
 if(gu==='mg'&&p.err.glu&&/phải từ/.test(p.err.glu))
  p.err.glu=`Đường huyết phải từ ${fmt(Math.round(LIM.glu[1]*GMG))} đến ${fmt(Math.round(LIM.glu[2]*GMG))} mg/dL`;
 if(p.dbp>=p.sbp)p.err.dbp='HA tâm trương phải thấp hơn tâm thu';
 p.map=p.err.sbp||p.err.dbp?NaN:Math.round((p.sbp+2*p.dbp)/3);
 p.bmi=p.kg/(p.cm/100)**2;
 const ibw=(p.sex==='f'?45.5:50)+.91*(p.cm-152.4);
 p.ibw=isNaN(ibw)?NaN:Math.max(30,ibw);p.adj=p.ibw+.4*(p.kg-p.ibw);
 p.crcl=(140-p.age)*p.kg*(p.sex==='f'?.85:1)/(72*p.cre/88.4);
 p.rrt=s.rrt||'no';p.preg=s.preg==='yes'&&p.sex==='f';p.bf=s.preg==='bf'&&p.sex==='f';p.htn=s.htn||'none';p.pde5=!!s.pde5;p.icp=!!s.icp;p.ecmo=!!s.ecmo;
 p.ok=!Object.keys(p.err).length;return p}
const WN={abw:'cân nặng thực',ibw:'cân nặng lý tưởng',adj:'cân nặng hiệu chỉnh'};
function weightFor(d,p){
 let m=p.wmode==='auto'||!p.wmode?(p.bmi>=30?d.wt:'abw'):p.wmode;
 if(m!=='abw'&&(isNaN(p.ibw)||p.kg<=p.ibw))m='abw';
 return {kg:Math.round((m==='abw'?p.kg:p[m])*10)/10,m}}
function mixFor(d,p,o){
 const [a0,v0]=d.mix(p),m={amp:0,amt:a0,vol:v0,solv:d.solv0?d.solv0(p):d.solv[0],...(o||{})};
 const amp=d.amps[m.amp]||d.amps[0];
 if(d.neat)m.amt=amp[0]/amp[1]*m.vol;
 m.ampN=m.amt/amp[0];m.draw=m.ampN*amp[1];m.add=Math.round((m.vol-m.draw)*100)/100;m.a=amp;
 m.bad=!(m.amt>0&&m.vol>0&&m.vol<=60)||m.add<0;
 m.conc=m.amt/m.vol*(d.mass==='mcg'?1000:d.mass==='g'?.001:1);           // theo đơn vị khối lượng của liều
 return m}
const r1=x=>Math.round((x+1e-9)*10)/10;                      // làm tròn 0,1 mL/h
const hourly=d=>d.unit.includes('phút')?60:1;
const perKg=d=>d.unit.includes('/kg');
const rateOf=(d,dose,w,conc)=>dose*(perKg(d)?w:1)*hourly(d)/conc;
const doseOf=(d,rate,w,conc)=>rate*conc/((perKg(d)?w:1)*hourly(d));
/* tổng liều vận mạch quy đổi noradrenalin (Kotani 2023), mcg/kg/phút */
const nee=o=>(o.nora||0)+(o.adre||0)+(o.dopa||0)/100+2.5*(o.vaso||0);
/* số bơm và số ống cho 24 giờ */
const supply=(d,m,rate)=>{const n=Math.ceil(24/Math.min(d.life||24,m.vol/rate)-1e-9);return {n,amp:d.ins?1:Math.ceil(n*(m.ampN<1?1:m.ampN)-1e-9)}};
/* chỉnh insulin theo đường huyết mới g, lần trước g0 (cách khoảng 1 giờ), tốc độ cur IU/h */
function insAdjust(dk,g,g0,cur,kg,gu){            // g, g0 luôn là mmol/L; gu chỉ đổi cách ghi ra
 const G=v=>gtxt(v,gu);
 const half=Math.round(cur/2*10)/10,d=g0-g,s=cur<3?.5:cur<=6?1:1.5;
 if(g<4)return [0,`Ngừng bơm. Glucose 30% 50 mL tĩnh mạch, đo lại sau 15 phút.${dk?' Còn toan ceton: tăng glucose truyền rồi chạy lại sớm.':''}`];
 if(dk){const low=Math.round(.05*kg*10)/10;
  if(g<13.9)return [Math.min(cur,low),`Dưới ${G(13.9)}: thêm glucose 5–10% vào dịch truyền, giữ khoảng 0,05 IU/kg/h.`];
  if(d>5)return [half,`Giảm nhanh hơn ${G(5)} trong lần này: giảm nửa tốc độ, xem lại tri giác và dịch.`];
  if(d<3)return [Math.round((cur+1)*10)/10,`Giảm chưa tới ${G(3)}: kiểm tra dây và bơm trước, rồi tăng 1 IU/h.`];
  return [cur,'Giảm đúng đích: giữ nguyên.']}
 if(g<5.6)return [0,`Ngừng bơm, đo lại sau 15–30 phút. Chạy lại nửa tốc độ khi trên ${G(7.8)}.`];
 if(g<7.8)return [half,'Dưới đích: giảm nửa tốc độ, đo lại sau 1 giờ.'];
 if(d>3)return [half,`Đang giảm nhanh hơn ${G(3)}: giảm nửa tốc độ, đo lại sau 1 giờ.`];
 if(g<=10)return [cur,`Trong đích ${fmt(gOut(7.8,gu))}–${fmt(gOut(10,gu))} ${gUn(gu)}: giữ nguyên.`];
 if(d>=1.5)return [cur,'Còn cao nhưng đang giảm tốt: giữ nguyên.'];
 const add=g>14?2*s:s;return [cur+add,`Trên đích: tăng ${fmt(add)} IU/h, đo lại sau 1 giờ.`]}
/* chống chỉ định/khóa tốc độ và cảnh báo cho từng thuốc */
function checks(d,p,dose,m,rate){
 const stop=[],warn=[],id=d.id,cap=Math.min(d.max,d.cap?d.cap(p):d.max);
 if(!(dose>0))stop.push(d.ins?'Insulin đang ngừng. Đo lại đường huyết sau 15 phút.':'Nhập liều lớn hơn 0.');
 if(dose>cap*1.0001)stop.push(`Vượt trần ${fmt(cap)} ${d.unit}${cap<d.max?(p.rrt!=='no'&&['milr','snp'].includes(id)?' vì đang lọc máu':' theo chức năng thận'):''}.`);
 else if(dose>d.warn*1.0001)warn.push(`Liều trên ${fmt(d.warn)} ${d.unit}: cần bác sĩ hồi sức xem lại.`);
 else if(dose<d.lo*.999&&dose>0)warn.push(`Liều dưới dải thường dùng (${fmt(d.lo)}–${fmt(d.hi)}).`);
 if(m.bad)stop.push('Công thức pha không hợp lệ: thuốc nhiều hơn thể tích bơm.');
 if(!p.tube&&['prop','mida','remi'].includes(id))stop.push('Chưa đặt nội khí quản: không truyền liên tục thuốc này.');
 if(!p.tube&&['fent','morp'].includes(id))warn.push('Đường thở chưa bảo đảm: theo dõi nhịp thở và EtCO₂ liên tục, sẵn naloxon.');
 if(p.egg&&id==='prop')stop.push('Có dị ứng trứng hoặc đậu nành: nhãn Mỹ chống chỉ định propofol.');
 if(p.block&&id==='dexm')stop.push('Block nhĩ thất cao độ hoặc nhịp chậm: không dùng dexmedetomidin.');
 if(p.lvot&&['dobu','milr'].includes(id))stop.push('Tắc nghẽn đường ra thất trái: tránh thuốc tăng co bóp.');
 if(p.maoi&&d.g==='vm'&&id!=='vaso'&&id!=='milr')warn.push('Có dùng IMAO: tăng huyết áp nặng. Bắt đầu bằng 1/10 liều thường dùng (nhất là dopamin).');
 if(p.maoi&&id==='morp')stop.push('Dùng IMAO trong 14 ngày: không dùng morphin.');
 if(p.maoi&&d.g==='gd'&&id!=='keta'&&id!=='morp')warn.push('Có dùng IMAO trong 14 ngày: opioid có thể gây phản ứng nặng.');
 if(!p.cvc&&d.g==='vm'){
  if(id==='nora'||id==='adre')warn.push(m.conc>20.01?`${fmt(m.conc)} mcg/mL quá đậm cho đường ngoại biên. Dùng ≤ 20 mcg/mL.`:'Đường ngoại biên chỉ tạm thời: tĩnh mạch lớn từ khuỷu trở lên, xem vị trí mỗi giờ, đặt catheter trung tâm sớm.');
  else warn.push('Nên truyền qua catheter tĩnh mạch trung tâm.')}
 if(p.hr<60&&id==='dexm'&&!p.block)warn.push('Nhịp tim < 60: dễ chậm thêm.');
 if(p.map<65&&['prop','dexm'].includes(id))warn.push('MAP < 65: thuốc này làm tụt huyết áp thêm. Nâng MAP trước.');
 if(p.map<65&&['dobu','milr'].includes(id))warn.push('MAP < 65: phối hợp thuốc co mạch (noradrenalin).');
 if(p.hr>=120&&['dobu','dopa','adre'].includes(id))warn.push('Nhịp tim ≥ 120: nguy cơ loạn nhịp nhanh.');
 if(id==='morp'&&p.crcl<30)warn.push('ClCr < 30: morphin tích lũy M6G (có nhãn chống chỉ định khi < 20). Ưu tiên fentanyl.');
 if(id==='morp'&&p.map<65)warn.push('MAP < 65: morphin gây giãn mạch. Ưu tiên fentanyl.');
 if(id==='mida'&&p.crcl<30)warn.push('ClCr < 30: chất chuyển hóa tích lũy, chậm tỉnh.');
 if(p.lvot&&id==='nica')stop.push('Hẹp van động mạch chủ nặng: nhãn chống chỉ định nicardipin, vì giảm hậu gánh làm xấu thêm cân bằng oxy cơ tim.');
 if(p.pde5&&['ntg','snp'].includes(id))stop.push('Đang dùng thuốc cường dương nhóm ức chế PDE5 (sildenafil, tadalafil, vardenafil): nhãn chống chỉ định, nguy cơ tụt huyết áp nặng.');
 if(p.icp&&id==='ntg')stop.push('Tăng áp lực nội sọ: nhãn chống chỉ định nitroglycerin tĩnh mạch.');
 if(p.block&&['esmo','dilt'].includes(id))stop.push('Nhịp chậm xoang nặng, block nhĩ thất trên độ một hoặc hội chứng nút xoang bệnh: nhãn chống chỉ định thuốc này.');
 if(p.shock==='tim'&&id==='dilt')stop.push('Sốc tim hoặc tụt huyết áp nặng: nhãn chống chỉ định diltiazem.');
 if(p.shock==='tim'&&id==='esmo')stop.push('Suy tim mất bù, sốc tim: nhãn chống chỉ định esmolol.');
 if(id==='snp'&&dose>2)warn.push('Trên 2 mcg/kg/phút: cyanid sinh ra nhanh hơn khả năng khử độc của cơ thể. Giữ mức này càng ngắn càng tốt.');
 if(id==='mgso'&&(p.crcl<30||p.rrt!=='no')&&dose>1)stop.push('Suy thận nặng hoặc đang lọc máu: nhãn giới hạn duy trì 1 g/h và tổng 20 g trong 48 giờ.');
 if(id==='mgso'&&p.htn!=='tsg')warn.push('Magie sulfat ở đây là liều dự phòng và cắt cơn giật của tiền sản giật, sản giật. Nếu dùng cho chỉ định khác thì liều này không áp dụng.');
 if(p.lvot&&id==='ura')warn.push('Hẹp van động mạch chủ hoặc van hai lá: nhãn urapidil xếp vào nhóm phải thận trọng đặc biệt.');
 if(p.liver&&id==='ura')warn.push('Suy gan: nhãn urapidil xếp vào nhóm phải thận trọng đặc biệt.');
 if(p.liver&&id==='snp')warn.push('Suy gan: dễ ngộ độc cyanid hơn. Giữ liều thấp nhất và thời gian ngắn nhất.');
 if(p.rrt==='hd'&&id==='esmo')warn.push('Đang chạy thận nhân tạo: nhãn cảnh báo thuốc chẹn bêta tĩnh mạch có thể gây tăng kali máu nguy hiểm tính mạng. Theo dõi điện giải.');
 if(isFinite(rate)&&rate>0&&m.vol/rate<1)warn.push(`Tốc độ ${fmt(rate)} mL/h làm bơm ${fmt(m.vol)} mL cạn sau ${Math.round(m.vol/rate*60)} phút, phải thay bơm liên tục. Pha đậm hơn nếu nhãn cho phép, hoặc chuyển sang bơm thể tích.`);
 if(id==='ura'&&m.conc>4.001)warn.push(`${fmt(m.conc)} mg/mL vượt nồng độ tương hợp tối đa của nhãn urapidil là 4 mg/mL.`);
 if(isNaN(p.ibw)&&['adj','ibw'].includes(d.wt))warn.push(`Chưa nhập chiều cao nên liều đang tính theo cân nặng thực ${fmt(p.kg)} kg. Nhãn thuốc này tính theo cân nặng ${d.wt==='adj'?'hiệu chỉnh':'lý tưởng'}; nếu người bệnh thừa cân thì tốc độ đang cao hơn mức nhãn khuyên. Nhập chiều cao để ra liều đúng.`);
 if(d.g==='ha'&&isFinite(p.map)&&p.map<65)stop.push(`MAP ${fmt(p.map)} dưới 65: không bắt đầu thuốc hạ áp khi huyết áp đang thấp. Tìm nguyên nhân tụt áp trước. Ngưỡng 65 lấy từ đích tưới máu của hướng dẫn điều trị, không có trên nhãn thuốc.`);
 else if(d.g==='ha'&&isFinite(p.map)&&p.map<75)warn.push(`MAP hiện tại ${fmt(p.map)}: xem lại chỉ định hạ áp trước khi truyền.`);
 if(p.liver&&['fent','morp','mida','prop','dexm','keta'].includes(id))warn.push('Suy gan nặng: thải chậm, dùng liều thấp và chỉnh thưa hơn.');
 if(isNaN(p.crcl)&&['morp','mida','milr','snp'].includes(id)&&p.rrt==='no')warn.push('Chưa có creatinin: chưa chỉnh được theo chức năng thận.');
 if(p.rrt!=='no'&&RRTD[(d.mk||id)]&&RRTD[(d.mk||id)][0]!=='ok')warn.push(`Đang lọc máu: ${RRTD[(d.mk||id)][0]==='avoid'?'nên chọn thuốc khác':'cần chỉnh cách dùng'}, xem mục Tình huống đặc biệt ở tab Cách pha.`);
 if(p.preg&&PREG[(d.mk||id)]&&PREG[(d.mk||id)][0]==='care')warn.push('Đang có thai: thuốc này chỉ dùng khi lợi ích vượt nguy cơ, xem mục Tình huống đặc biệt ở tab Cách pha.');
 if(p.bf&&LACT[(d.mk||id)]&&LACT[(d.mk||id)][0]!=='ok')warn.push('Đang cho con bú: xem mục Tình huống đặc biệt ở tab Cách pha.');
 if(p.ecmo&&ECMOD[(d.mk||id)])warn.push('Đang chạy ECMO: nhu cầu liều khác thường, xem mục Tình huống đặc biệt ở tab Cách pha.');
 if(d.ins){
  if(isNaN(p.glu))stop.push('Nhập đường huyết trước khi truyền insulin.');
  else if(p.glu<4)stop.push(`Đường huyết ${gtxt(p.glu,p.gu)}: xử trí hạ đường huyết, không truyền insulin.`);
  else if(id==='insu'&&p.glu<5.6)stop.push(`Đường huyết ${gtxt(p.glu,p.gu)}: ngừng insulin, đo lại sau 15–30 phút.`);
  else if(id==='insu'&&p.glu<7.8)warn.push(`Đường huyết dưới đích ${gtxt(7.8,p.gu)}: giảm nửa tốc độ, không bắt đầu mới.`);
  if(id==='inDK'){
   if(isNaN(p.k))stop.push('Phải có kết quả kali trước khi truyền insulin.');
   else if(p.k<3.5)stop.push(`Kali ${fmt(p.k)} < 3,5: hoãn insulin, bù kali 10–20 mmol/h trước.`);
   if(p.dm==='none')warn.push('Chưa chọn DKA hoặc HHS ở phần thông số.');
  }else{
   if(p.dm!=='none')warn.push('Đang chọn DKA hoặc HHS: dùng mục "Actrapid DKA, HHS".');
   if(p.k<3.5)warn.push(`Kali ${fmt(p.k)}: insulin làm hạ kali thêm, bù kali trước.`);
   if(isNaN(p.k))warn.push('Chưa có kali máu: làm trước khi truyền.')}
  if(m.conc>1.001)warn.push('Đậm hơn 1 IU/mL: vượt nồng độ nhãn cho phép.');
  if(m.a[0]/m.a[1]<100)warn.push('Đang dùng lọ 40 IU/mL: phải dùng bơm tiêm insulin loại 40.')}
 if(id==='dobu'&&m.conc>5001)warn.push('Đậm hơn 5 mg/mL, vượt nồng độ tối đa.');
 if(id==='nora'&&m.solv==='NaCl 0,9%')warn.push('Nhãn gốc không khuyên pha noradrenalin trong NaCl 0,9% đơn thuần.');
 if(id==='adre'&&m.solv==='NaCl 0,9%'&&p.shock!=='pv')warn.push('Ngoài phản vệ, nhãn không khuyên pha adrenalin trong NaCl 0,9% đơn thuần.');
 if(id==='prop'&&dose>=3)warn.push('Từ 3 mg/kg/h: nguy cơ PRIS, nhất là khi quá 48 giờ. Kiểm tra CK và triglycerid sớm.');
 if(!stop.length){
  if(rate<.5)warn.push('Tốc độ < 0,5 mL/h: bơm kém chính xác, nên pha loãng hơn.');
  if(m.vol/rate<2)warn.push('Bơm hết trong dưới 2 giờ: pha đậm hơn (qua đường trung tâm) và chuẩn bị bơm kế tiếp.')}
 return {stop,warn}}
function suggest(p){
 const r={},low=p.map<p.goal;
 if(p.shock==='pv')r.adre='Phản vệ kém đáp ứng adrenalin tiêm bắp và đã truyền đủ dịch.';
 else if(p.shock==='tim'){if(low)r.nora=`MAP ${p.map} dưới đích ${p.goal}: noradrenalin giữ huyết áp.`;
  if(!p.lvot)r.dobu='Sốc tim: tăng co bóp khi còn giảm tưới máu.'}
 else if(low&&p.shock!=='none')r.nora=p.shock==='mau'?'Tạm giữ MAP trong lúc cầm máu và truyền máu.':`MAP ${p.map} dưới đích ${p.goal}.`;
 if(p.cpot>=3)r.fent=`CPOT ${p.cpot} (≥ 3): giảm đau trước, an thần sau.`;
 if(p.rass>p.rassT){
  const light=p.rassT>=-2;
  if(!p.tube){if(p.rass>=1&&!p.block&&p.map>=65&&p.hr>=60)r.dexm='Kích động, chưa đặt nội khí quản: ít ức chế hô hấp nhất.'}
  else if(p.map<65)r.mida='MAP < 65: midazolam liều thấp. Đổi sang propofol hoặc dexmedetomidin khi huyết áp ổn.';
  else if(light&&!p.block&&p.hr>=60&&p.rass<=1)r.dexm='Đích an thần nhẹ, huyết động ổn: ít sảng hơn benzodiazepin.';
  else if(!p.egg)r.prop='Huyết động ổn: chỉnh nhanh, tỉnh nhanh.';
  else r.mida='Dị ứng trứng hoặc đậu nành: thay propofol.'}
 // Ngưỡng bắt đầu hạ áp: lấy từ hướng dẫn điều trị, không có trên nhãn thuốc. Xem mục Nguồn.
 const haOK=isFinite(p.map)&&p.map>=65,hi=(s,d)=>p.sbp>=s||(d&&p.dbp>=d);
 if(p.htn&&p.htn!=='none'&&haOK){
  if(p.htn==='aorta'&&p.sbp>120){r.esmo='Bóc tách động mạch chủ: khống chế tần số tim bằng thuốc chẹn trước, rồi mới giãn mạch.';r.nica='Đã khống chế được tần số tim thì thêm thuốc giãn mạch để hạ huyết áp.'}
  else if(p.htn==='acs'&&p.sbp>=110)r.ntg='Hội chứng vành cấp hoặc phù phổi cấp: nitroglycerin vừa giảm tiền gánh vừa hạ huyết áp.';
  else if(p.htn==='stroke'&&hi(180))r.nica='Đột quỵ: nicardipin dễ chỉnh và không làm tăng áp lực nội sọ như nitroglycerin.';
  else if(p.htn==='tsg'&&hi(160,110))r.nica='Tiền sản giật: nicardipin là thuốc truyền quen dùng. Magie sulfat dự phòng co giật là việc riêng, thuốc hạ áp không thay được.';
  else if(p.htn==='con'&&hi(180,120))r.nica=`Cơn tăng huyết áp (HATT ${fmt(p.sbp)}): nicardipin dễ chỉnh, ít gây nhịp nhanh phản xạ hơn nitroprussiat.`}
 if(p.htn==='tsg')r.mgso='Tiền sản giật: magie sulfat dự phòng co giật, chạy song song với thuốc hạ áp chứ không thay thế.';
 if(p.glu<4){}
 else if(p.dm!=='none'&&p.dm)r.inDK=p.dm==='hhs'?'HHS: insulin liều thấp sau khi bù dịch.':'DKA: insulin truyền liên tục sau khi bù dịch và biết kali.';
 else if(p.glu>=10)r.insu=`Đường huyết ${gtxt(p.glu,p.gu)} (từ ${gtxt(10,p.gu)} trở lên). Nên xác nhận bằng hai lần đo.`;
 return r}
