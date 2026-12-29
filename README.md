# SE-ICU: bơm tiêm điện ICU

Ứng dụng web tính liều, cách pha, tốc độ (mL/h) và lịch theo dõi cho thuốc truyền bằng bơm tiêm điện ở người lớn.

> Công cụ hỗ trợ tính toán, chưa được hội đồng chuyên môn thẩm định. Dược lâm sàng và trưởng khoa cần duyệt bảng liều trước khi dùng cho người bệnh. Hai người kiểm tra độc lập mỗi lần pha và cài bơm.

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
