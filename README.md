# SE-ICU: bơm tiêm điện ICU

Ứng dụng web tính liều, cách pha, tốc độ (mL/h) và lịch theo dõi cho thuốc truyền bằng bơm tiêm điện ở người lớn.

> Công cụ hỗ trợ tính toán, chưa được hội đồng chuyên môn thẩm định. Dược lâm sàng và trưởng khoa cần duyệt bảng liều trước khi dùng cho người bệnh. Hai người kiểm tra độc lập mỗi lần pha và cài bơm.

## Các tab
`Bơm` nhập thông số và chỉnh tốc độ · `Cách pha` · `Theo dõi` mốc giờ và xét nghiệm · `An toàn` bảng kiểm và xử trí biến cố · `Nhật ký`. Địa chỉ trang nhớ tab đang mở (`#cach-pha`), chuyển tab bằng phím mũi tên trái phải. Khi in thì in cả năm tab. Thông tin liên hệ và mục Nguồn nằm ở chân trang, thấy được từ mọi tab.

## Tab con trong khung Thông số
Khung nhập chia sáu tab con để không phải cuộn một cột dài: `Người bệnh` · `Huyết động` · `Xét nghiệm` · `An thần, đau` · `Tình huống đặc biệt` · `Tình trạng và tiền căn`. Mỗi lần chỉ hiện một nhóm, cao nhất sáu ô. Khung từ 1460 px xuống còn 585 px.

Vì ô bị ẩn vẫn tính vào kết quả nên tab con có dấu hiệu: **chấm đỏ** khi trong nhóm có ô nhập sai, **số** khi nhóm Tình huống đặc biệt hoặc Tình trạng và tiền căn đang bật mấy mục. Danh sách lỗi và dải MAP, BMI, ClCr luôn nằm ngoài tab con nên không bao giờ bị che.

Phần `Chọn thuốc` nằm ngay dưới khung Thông số ở cột trái, không nằm lẫn dưới các bơm.

## Hai chế độ nhập
`Khoa phòng` hỏi 13 ô (14 nếu người bệnh là nữ, thêm ô thai kỳ): giường, tuổi, giới, cân nặng, chiều cao, mạch, huyết áp, MAP đích, kali, creatinin, glucose, kèm các ô đánh dấu chống chỉ định. Ở chế độ Khoa phòng, tab con `An thần, đau` biến mất hẳn. `ICU` hỏi thêm lactat, DKA/HHS, CPOT, RASS, loại sốc và cách chọn cân nặng. Giá trị đã nhập không mất khi đổi chế độ. Ở chế độ Khoa phòng mà có vận mạch, trang nhắc theo dõi liên tục và báo hồi sức.

## Nhóm sản khoa

Một bơm: `Magie sulfat`, cho dự phòng sản giật ở người tiền sản giật và cắt cơn ở người sản giật. Pha 7,5 g trong 50 mL thành 0,15 g/mL; với ống 15% (1,5 g/10 mL) hay gặp ở Việt Nam thì 5 ống vừa đủ 50 mL, không cần pha thêm. Duy trì 1 g/h chạy 6,7 mL/h.

Thuốc này thải qua thận nên suy thận là tình huống nguy hiểm nhất: creatinin clearance dưới 30 hoặc đang lọc máu thì phần mềm chặn ở 1 g/h, đúng con số nhãn. Mục theo dõi đặt phản xạ gân xương bánh chè lên đầu vì mất phản xạ là dấu ngộ độc phải ngừng ngay.

## Nhóm hạ áp
Sáu bơm: `Nicardipin` · `Nitroglycerin` · `Natri nitroprussiat` · `Urapidil` · `Esmolol` · `Diltiazem`. Ô `Tình huống tăng huyết áp` ở tab con Huyết động (cơn tăng huyết áp, đột quỵ, bóc tách động mạch chủ, hội chứng vành cấp hoặc phù phổi cấp, tiền sản giật) quyết định phần mềm gợi ý thuốc nào.

Khóa an toàn lấy thẳng từ mục chống chỉ định của nhãn: PDE5 (sildenafil, tadalafil, vardenafil) khóa nitroglycerin và nitroprussiat; tăng áp lực nội sọ khóa nitroglycerin; block nhĩ thất hoặc nhịp chậm khóa esmolol và diltiazem; hẹp chủ nặng khóa nicardipin; sốc tim khóa cả esmolol và diltiazem.

Nitroprussiat có trần theo chức năng thận ngay trong phần mềm: eGFR dưới 30 thì trần 3 mcg/kg/phút, đang lọc máu hoặc vô niệu thì 1 mcg/kg/phút, còn lại 10. Trên 2 mcg/kg/phút thì phần mềm nhắc cyanid sinh ra nhanh hơn khả năng khử độc của cơ thể.

Hai con số **không hạ quá 25% MAP trong giờ đầu** và **đích HATT 100–120 mmHg, nhịp tim dưới 60 khi bóc tách động mạch chủ** lấy từ hướng dẫn điều trị chứ không có trên nhãn; phần mềm ghi rõ điều đó ngay tại chỗ hiển thị và trong mục Nguồn.

Urapidil không có nhãn FDA nên lấy từ Fachinformation Ebrantil i.v. 50 mg của Takeda (Đức): cách pha cho bơm tiêm điện, nồng độ tối đa tương hợp 4 mg/mL, tốc độ khởi đầu 2 mg/phút, duy trì trung bình 9 mg/h. Nhãn không cho trần duy trì cụ thể nên phần mềm cảnh báo khi vượt 30 mg/h. Nhãn cấm dùng trong thai kỳ và khi cho con bú.

## Tình huống đặc biệt
Ô `Thai kỳ, cho con bú` với ba lựa chọn Không, Đang có thai, Đang cho con bú (chỉ hỏi khi người bệnh là nữ), ô `Lọc máu` (thận nhân tạo, lọc màng bụng, lọc liên tục, lọc kéo dài) và ô đánh dấu `Đang chạy ECMO`. Bật ô nào thì mỗi thẻ thuốc ở tab Cách pha hiện mục **Tình huống đặc biệt** với ba mức như phần mềm Liều Thận: `Dùng được`, `Cân nhắc`, `Tránh dùng`, kèm lý do. Tình huống chưa bật vẫn xem được trong mục thu gọn.

Tác động lên tính toán, không chỉ chữ: đang lọc máu thì trần milrinon hạ xuống 0,20 mcg/kg/phút (bậc ClCr 5 mL/phút của nhãn) và bơm bị khóa nếu đặt cao hơn; morphin báo đỏ `Tránh dùng` vì M3G và M6G tích lũy.

Nguồn: thai kỳ lấy mục 8.1 và cho con bú lấy mục 8.2 của nhãn FDA, riêng dexmedetomidin và insulin lấy nhãn Anh; dobutamin không có mục cho con bú nên phần mềm suy ra từ dược động học và ghi rõ như vậy; lọc máu lấy bảng IHD, PIRRT, CRRT của Guzzo A và cộng sự, Ann Intensive Care 2025; ECMO lấy hai tổng quan 2025. Bảng nguồn không có cột lọc màng bụng nên phần mềm dùng dòng thận nhân tạo và ghi rõ đó là suy ra. Dữ liệu nằm ở cuối `drugs.js`.

## Biểu đồ nhật ký
Mỗi chỉ số một ô riêng vì đơn vị khác nhau (không dùng hai trục trên cùng một ô): MAP kèm đường đích, mạch, glucose, rồi từng thuốc. Liều thuốc vẽ dạng bậc thang vì giữ nguyên cho tới lần chỉnh sau, bậc cuối kéo tới mép phải là liều đang chạy. Rê chuột hoặc chạm để xem toàn bộ số liệu tại một mốc. Bảng chi tiết nằm ngay dưới biểu đồ. Màu đường vẽ lấy theo màu nhãn thuốc ở giá bơm, đã kiểm độ tương phản cho cả chế độ sáng và tối.

## Thuốc
- Vận mạch: noradrenalin, adrenalin, vasopressin, dobutamin, dopamin, milrinon
- Giảm đau: fentanyl, morphin, remifentanil, ketamin
- An thần: propofol, midazolam, dexmedetomidin
- Đường huyết: Actrapid cho tăng đường huyết ở ICU, DKA và HHS

## Chạy
Mở `index.html` bằng trình duyệt. Không cần cài đặt, không cần mạng (chỉ phông chữ tải từ Google Fonts).

Đưa lên web: Settings, Pages, chọn nhánh `main`, thư mục `/ (root)`.

## Tệp
| Tệp | Nội dung |
|---|---|
| `drugs.js` | Liều, công thức pha, theo dõi, xét nghiệm, xử trí biến cố. Sửa phác đồ của khoa tại đây |
| `calc.js` | Hàm tính và cảnh báo an toàn |
| `app.js` | Giao diện |
| `tests/` | Kiểm thử |

## Kiểm thử
```bash
node tests/calc.test.js
```
```bash
node tests/ui.test.js
```
Kiểm thử giao diện cần Playwright. Chạy lại cả hai mỗi khi sửa liều.

## Dữ liệu
Thông số người bệnh chỉ nằm trong tab trình duyệt, không gửi đi đâu. Đừng nhập tên người bệnh.

## Liên hệ
Bác sĩ Nguyễn Tấn Tài, Khoa Ngoại tiết niệu, Bệnh viện Đa khoa Xuyên Á Vĩnh Long
Di động: 0837114949. E-Mail: drtaiurology@gmail.com

## Khung Chọn thuốc

Mặc định gập hết, chỉ hiện sáu tên nhóm. Bấm vào một nhóm thì nhóm đó mở ra và nhóm đang mở đóng lại, nên khung luôn gọn. Mỗi nhóm có huy hiệu đếm số bơm đang chạy trong nhóm, để biết nhóm nào có thuốc mà không cần mở ra xem. Trên màn hình 390 px, khung từ hơn 1000 px rút còn khoảng 290 px.

## Khóa an toàn cho nhóm hạ áp

Hai tầng, độc lập với nhau:

**Tầng gợi ý.** Phần mềm chỉ gợi ý thuốc hạ áp khi huyết áp thật sự đã trên ngưỡng điều trị của chính bệnh cảnh đó: bóc tách động mạch chủ HATT trên 120 (theo đích 100–120), tiền sản giật HATT từ 160 hoặc HATTr từ 110, cơn tăng huyết áp HATT từ 180 hoặc HATTr từ 120, đột quỵ HATT từ 180, hội chứng vành cấp HATT từ 110. Các ngưỡng này lấy từ hướng dẫn điều trị, **không có trên nhãn thuốc**, nên cần hội đồng chuyên môn duyệt.

**Tầng thẻ thuốc.** MAP dưới 65 thì mọi thuốc hạ áp bị khóa cứng, không ra tốc độ bơm, kể cả khi người dùng tự bấm chọn. Tầng này không phụ thuộc vào bệnh cảnh đã chọn.

Ngoài ra, chọn một bệnh cảnh tăng huyết áp trong khi MAP dưới 65 sẽ hiện cảnh báo nói thẳng rằng hai dữ kiện này mâu thuẫn; riêng bóc tách động mạch chủ thì nhắc đây là bệnh cảnh của vỡ, chèn ép tim hoặc hở van cấp.

`tests/suggest.test.js` quét 65.951 tổ hợp thông số và bắt lỗi nếu có bất kỳ gợi ý nào mâu thuẫn với sinh lý.

## Chiều cao và cơ sở tính liều

Sáu bơm tính liều theo cân nặng lý tưởng hoặc hiệu chỉnh: fentanyl, remifentanil, ketamin, propofol, midazolam, dexmedetomidin. Không có chiều cao thì không tính được hai cân nặng đó, phần mềm đành dùng cân nặng thực, và người thừa cân sẽ bị quá liều. Đo thử trên người 150 kg: propofol 30,7 lên 45 mL/h, fentanyl 51,2 lên 75 mL/h, remifentanil 21,2 lên 45 mL/h, tức hơn gấp đôi.

Vì vậy cảnh báo được đặt ngay trên thẻ thuốc, chỗ điều dưỡng đọc con số, chứ không chỉ ở phần ghi chú chung.

## Giới hạn khi pha

Người dùng sửa được lượng thuốc và thể tích, nên phần mềm kiểm hai điều mà trước đây chỉ nằm trong lời văn:

Tốc độ làm bơm cạn **dưới một giờ** thì cảnh báo kèm số phút, vì phải thay bơm liên tục. Ở liều thường chỉ nitroglycerin và esmolol chạm ngưỡng này; ở liều trần có thêm noradrenalin, adrenalin, fentanyl, remifentanil và urapidil. Cảnh báo này cũng bắt được trường hợp pha loãng quá tay.

Nồng độ urapidil **trên 4 mg/mL** thì cảnh báo, theo giới hạn tương hợp của nhãn Đức.

## Đơn vị đường huyết

Ô Glucose có ô chọn đơn vị ngay bên cạnh: **mmol/L** hoặc **mg/dL** (đường mao mạch). Phần mềm nhớ lựa chọn
trong `localStorage` khoá `btd-gu`, nên mở ca mới vẫn giữ đơn vị quen dùng của khoa.

Nguyên tắc: **lõi tính toán chỉ biết mmol/L.** Mọi ngưỡng (4 · 5,6 · 7,8 · 10 · 13,9 mmol/L) và hàm
`insAdjust` đều giữ nguyên con số. Quy đổi chỉ xảy ra ở hai lớp ngoài cùng:

- **lớp nhập** — `patient()` chia cho 18 trước khi kiểm khoảng cho phép, nên gõ 250 mg/dL hay 13,9 mmol/L
  cho ra cùng một `p.glu`;
- **lớp hiện** — `gOut()`, `gUn()`, `gtxt()` trong `calc.js` đổi ngược lại khi viết ra màn hình.

Hệ số là **18** (1 mmol/L = 18 mg/dL), đúng bằng hệ số dòng "quy đổi" vốn có, nên đổi qua đổi lại không
sai số: 14 → 252 → 14.

Những chỗ đã đổi theo đơn vị: ô nhập, dòng tính sẵn (luôn hiện đơn vị **còn lại**, để hai con số cùng
nằm trên màn hình), câu gợi ý thuốc, câu khóa và cảnh báo trên thẻ thuốc, báo lỗi khoảng cho phép,
ô "Chỉnh theo đường huyết mới" và lời dặn của nó, bảng nhật ký, chú giải khi rê chuột, nhãn trục biểu đồ,
bản chép và khối thông số của bản in.

Hai điều phải giữ khi sửa về sau:

1. **Nhật ký luôn lưu mmol/L** (`l.g`), kèm `l.gu` ghi lại đơn vị lúc nhập. Nhờ vậy ca ghi bằng mg/dL vẫn
   vẽ đúng khi sau này xem bằng mmol/L, và nhật ký cũ không bị đọc sai.
2. **Đổi đơn vị phải đổi luôn con số trong ô nhập.** `morph()` cố tình không ghi đè ô đang được gõ, nên
   trình xử lý phải tự đặt lại `#glu` và `#insN` bằng `queueMicrotask`. Thiếu bước này, màn hình hiện 14
   trong khi dữ liệu là 252 — đúng loại sai số đơn vị gây chết người. `tests/ui.test.js` có phép kiểm chặn.

## Tab An toàn

Hai khối, dựng trong `render()`:

- **Kiểm tra trước khi chạy bơm** — `CHECKLIST`, 7 mục cố định, không phụ thuộc thuốc. Tick vào thì
  phần mềm ghi lại giờ tick (`S.done['k'+i]`), ca mới xoá hết.
- **Xử trí nhanh khi có biến cố** — `RESCUE`, 15 mục, chỉ hiện mục nào gắn với thuốc đang có trong ca.
  Thuốc bị khoá vẫn hiện mục xử trí, vì người dùng có thể đã trót chạy trước khi nhập số.

Ba ràng buộc, `tests/audit.test.js` giữ:

1. **Mọi thuốc phải có ít nhất một mục xử trí.** 22 thuốc, không sót.
2. **Bốn thuốc co mạch (nora, adre, dopa, vaso) phải có mục thoát mạch.** Thoát mạch thuốc co mạch
   gây hoại tử mô. Vasopressin có mục riêng vì không có thuốc giải trực tiếp: phentolamin chỉ giãn mạch
   chứ không đối kháng thụ thể V1, chứng cứ chủ yếu từ báo cáo ca.
3. **Ngưỡng đường huyết trong mục xử trí viết dạng `{4}`,** không ghi cứng đơn vị. `gsub()` trong
   `calc.js` đổi sang đơn vị người dùng đang chọn lúc hiện ra, nên người quen đọc mg/dL thấy
   "dưới 72 mg/dL" chứ không thấy con số mmol.

Bản chép mang theo cả hai khối: danh mục kiểm tra kèm `[x]` và giờ tick, rồi phần xử trí biến cố.
Bản in cũng có, vì mọi tab đều in.

## Mốc theo dõi và ngày

Mốc dưới 24 giờ mà vượt qua nửa đêm thì ghi thêm hôm sau; mốc từ một ngày trở lên đã tự nói +1 ngày, +2 ngày nên không ghi thêm. Số ngày lấy từ lịch thật chứ không suy từ số giờ.

`tests/audit.test.js` quét 1.344 cách pha và toàn bộ dữ liệu theo dõi: khớp thể tích, nồng độ, số ống, dung môi, mã xét nghiệm, thứ tự mốc, mục xử trí sự cố, và các xét nghiệm bắt buộc theo độc tính đã biết của từng thuốc.

## Thuốc đang chạy và thuốc được gợi ý

`render()` dựng danh sách thuốc như sau:

```js
const ids = S.sel || [...new Set([...Object.keys(sg), ...running])];
```

- `sg` — thuốc `suggest()` gợi ý theo thông số **hiện tại**.
- `running` — thuốc đã có trong `S.dose`, tức đã chốt liều: **đang chạy trên người bệnh**.
- `S.sel` — danh sách người dùng tự chọn. Khi có, danh sách này là trên hết, kể cả để bỏ thuốc ra.

Vì sao phải hợp hai danh sách: gợi ý đọc thông số hiện tại, mà thuốc đang chạy chính là thứ làm
thông số tốt lên. Noradrenalin kéo MAP từ 54 lên 93 thì `suggest()` thôi gợi ý nó; Actrapid hạ
đường huyết từ 18 xuống 9,8 thì cũng vậy. Trước bản 2026-12-31.3, lúc đó **cả thẻ thuốc, ô "Chỉnh
theo đường huyết mới" lẫn nút ghi nhật ký cùng biến mất**, và lần bấm "Áp dụng" đó không ghi được
dòng nào — `addLog()` thoát sớm vì `rs` rỗng. Người bệnh vẫn đang truyền thuốc, phần mềm thì coi
như không có bơm nào.

Ba điều phải giữ, `tests/ui.test.js` kiểm cả ba:

1. Thuốc đã chốt liều không biến mất khi thông số về ngưỡng.
2. Bỏ thuốc bằng tay vẫn bỏ được, và bỏ rồi thì "Về gợi ý tự động" không làm nó sống lại
   (vì bỏ thuốc có `delete S.dose[d]`).
3. Thuốc mới có chỉ định vẫn tự hiện ở chế độ tự động.

Nhật ký không có giới hạn số dòng: 60 dòng với 3 thuốc chiếm khoảng 19 KB trong `sessionStorage`
và vẽ biểu đồ trong dưới một giây.

## Nhật ký và biểu đồ

Hồ sơ ca bệnh và nhật ký nằm trong **sessionStorage**, đóng tab là mất, nên máy trạm dùng chung không giữ lại số liệu người bệnh. Chỉ thói quen pha thuốc của khoa nằm trong localStorage, và trong đó không có gì của người bệnh.

Biểu đồ tách **mỗi chỉ số một ô riêng** vì các thuốc khác đơn vị nhau; không bao giờ chồng hai thang đo lên một trục.

Trục ngang đặt điểm **theo thời gian thật**, nên ba lần chỉnh liều cách nhau 5 phút nằm sát nhau còn khoảng nghỉ mười tiếng thì rộng ra đúng như ngoài đời. Nhãn giờ chọn theo khoảng cách trên hình chứ không theo thứ tự, nên không chồng chữ khi các lần ghi dồn cục.

Giá trị chưa có thì để trống chứ không vẽ bằng 0: thuốc chưa khởi động không có đường, lần nào không đo đường huyết thì đường gãy ở đó, và chưa đo lần nào thì không hiện ô. Phân biệt này quan trọng vì **0 nghĩa là đã ngừng thuốc**, khác hẳn với chưa chạy.

## Bản chép và bản in

Bản chép mang đủ: thông số người bệnh, từng bơm với liều, tốc độ, công thức pha, cách chỉnh và số ống cho 24 giờ, các lưu ý, tổng vận mạch quy đổi, nhật ký, lưu ý chung, mốc theo dõi và cận lâm sàng. Thuốc bị khoá thì ghi **KHÔNG RA TỐC ĐỘ** kèm lý do, và không kèm con số tốc độ nào.

Bản in thêm khối **Thông số đã nhập**, chỉ hiện khi in. Khối này dựng thẳng từ bảng FIELDS nên không sót ô nào, kể cả những tab con đang đóng lúc bấm in. Tờ giấy rời khỏi máy phải mang theo dữ liệu đã dùng để tính liều, nhất là **cân nặng**, vì gần như mọi liều đều tính theo mcg/kg/phút.

Câu cảnh báo trên bản chép và bản in phải giống hệt trên màn hình: chưa được hội đồng chuyên môn thẩm định, dược lâm sàng và trưởng khoa cần duyệt, cần hai người kiểm tra, không dùng cho trẻ em.

## Số bản và bộ nhớ đệm

GitHub Pages gửi tệp mã kèm `cache-control: max-age=600` mà tên tệp không đổi, nên trình duyệt cứ dùng lại bản cũ trong máy và người dùng tưởng bản cập nhật không chạy. Vì vậy mỗi địa chỉ tệp mang theo `?v=<số bản>`, và số bản hiện ngay dưới chân trang để biết máy đang chạy bản nào.

**Mỗi lần tải bản mới lên kho phải đổi số bản ở hai chỗ**: bốn chỗ `?v=` trong `index.html` và hằng `BUILD` trong `app.js`. Không đổi thì người dùng vẫn thấy bản cũ. `tests/ui.test.js` kiểm hai chỗ này có khớp nhau không.

## Chạy kiểm thử

```
node tests/calc.test.js
node tests/suggest.test.js
node tests/audit.test.js
node tests/ui.test.js
```

`tests/ui.test.js` nhận thêm một tham số tuỳ chọn là thư mục để lưu ảnh chụp màn hình và bản in PDF. **Mọi phép kiểm đều chạy dù có tham số đó hay không**; chỉ việc ghi ảnh và PDF mới phụ thuộc vào nó. Trước đây một phần lớn các phép kiểm nằm lọt trong nhánh chỉ chạy khi có thư mục ảnh, nên chúng im lặng không chạy và bộ kiểm thử vẫn báo đạt. Nếu sau này thêm phép kiểm mới, phải đặt ngoài nhánh `if(out)`.

Vài điều dễ vấp khi viết thêm kiểm thử giao diện:

- Nút **Bệnh nhân mới** đổi nhãn thành **Hoàn tác** sau lần bấm đầu, và nằm trong tab Bơm. Dùng hàm `newCase()`.
- Thuốc được gợi ý thì chip **đã bật sẵn**; bấm nữa là tắt. Dùng `chipOn()` khi muốn chắc chắn bật.
- Phép kiểm về trạng thái mặc định phải gọi `newCase()` trước, vì nó chạy giữa chừng sau nhiều thao tác.
- `.note` đầu trang là mô tả chế độ; câu cảnh báo nằm ở `#lienhe .note`.

## Cách đặt tên

Tên ô và tên đơn vị trong một phần mềm y tế là chỗ dễ gây hại mà không ai để ý, nên đã rà lại toàn bộ:

- `HATT` và `HATTr` đổi thành `HA tâm thu` và `HA tâm trương`. Hai tên cũ chỉ khác nhau một chữ cái, nằm cạnh nhau, mà nhập nhầm thì MAP sai theo, kéo theo cả gợi ý thuốc và cảnh báo.
- Đơn vị mạch đổi từ `l/ph` thành `lần/phút`, vì `l/ph` đọc được thành lít mỗi phút.
- `ClCr ... mL/ph` đổi thành `Thanh thải creatinin ... mL/phút`, vì `mL/ph` chỉ khác `mL/h` một chữ cái, mà `mL/h` là tốc độ bơm in trên mọi thẻ thuốc.
- Creatinin bổ sung `/L` còn thiếu, ô MAP đích bổ sung `mmHg`.
- `Tình huống tăng huyết áp` đổi thành `Bệnh cảnh tăng huyết áp`, để trong phần mềm chỉ còn một chỗ gọi là tình huống.
- Dòng tính sẵn viết đủ chữ thay vì viết tắt: `CN lý tưởng` thành `Cân nặng lý tưởng`, `Glucose ... mg/dL` thành `Đường huyết quy đổi ... mg/dL` để không lẫn với ô nhập đường huyết theo mmol/L.

## Màu theo nhóm

Màu không còn là nhãn phân loại mà là một thang cảnh báo: đỏ cho vận mạch, nhạt dần qua sản khoa, hạ áp, giảm đau, an thần, tới gần trắng cho insulin. Khung Chọn thuốc chia thành các mục theo thang đó, mỗi mục một dải màu riêng.

Biểu đồ nhật ký giữ bảng màu phân loại cũ, vì biểu đồ cần các màu phân biệt được với nhau trên nền trắng, điều mà một thang đỏ sang trắng không làm được.
