# SE-ICU: bơm tiêm điện ICU

Ứng dụng web tính liều, cách pha, tốc độ (mL/h) và lịch theo dõi cho thuốc truyền bằng bơm tiêm điện ở người lớn.

> Công cụ hỗ trợ tính toán, chưa được hội đồng chuyên môn thẩm định. Dược lâm sàng và trưởng khoa cần duyệt bảng liều trước khi dùng cho người bệnh. Hai người kiểm tra độc lập mỗi lần pha và cài bơm.

## Các tab
`Bơm` nhập thông số và chỉnh tốc độ · `Cách pha` · `Theo dõi` mốc giờ và xét nghiệm · `An toàn` bảng kiểm và xử trí biến cố · `Nhật ký`. Địa chỉ trang nhớ tab đang mở (`#cach-pha`), chuyển tab bằng phím mũi tên trái phải. Khi in thì in cả năm tab. Thông tin liên hệ và mục Nguồn nằm ở chân trang, thấy được từ mọi tab.

## Tab con trong khung Thông số
Khung nhập chia sáu tab con để không phải cuộn một cột dài: `Người bệnh` · `Huyết động` · `Xét nghiệm` · `An thần, đau` · `Tình huống` · `Chống chỉ định`. Mỗi lần chỉ hiện một nhóm, cao nhất sáu ô. Khung từ 1460 px xuống còn 585 px.

Vì ô bị ẩn vẫn tính vào kết quả nên tab con có dấu hiệu: **chấm đỏ** khi trong nhóm có ô nhập sai, **số** khi nhóm Tình huống hoặc Chống chỉ định đang bật mấy mục. Danh sách lỗi và dải MAP, BMI, ClCr luôn nằm ngoài tab con nên không bao giờ bị che.

Phần `Chọn thuốc` nằm ngay dưới khung Thông số ở cột trái, không nằm lẫn dưới các bơm.

## Hai chế độ nhập
`Khoa phòng` hỏi 13 ô (14 nếu người bệnh là nữ, thêm ô thai kỳ): giường, tuổi, giới, cân nặng, chiều cao, mạch, huyết áp, MAP đích, kali, creatinin, glucose, kèm các ô đánh dấu chống chỉ định. Ở chế độ Khoa phòng, tab con `An thần, đau` biến mất hẳn. `ICU` hỏi thêm lactat, DKA/HHS, CPOT, RASS, loại sốc và cách chọn cân nặng. Giá trị đã nhập không mất khi đổi chế độ. Ở chế độ Khoa phòng mà có vận mạch, trang nhắc theo dõi liên tục và báo hồi sức.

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
