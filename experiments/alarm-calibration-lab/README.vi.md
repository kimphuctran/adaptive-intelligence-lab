# Hiệu chuẩn cảnh báo

[English](README.md) · [Français](README.fr.md) · [Nederlands](README.nl.md) · **Tiếng Việt**

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Cần bao nhiêu bằng chứng trước khi lắp cảnh báo bảo trì?

Một nhà máy so sánh nhiều bộ phát hiện bất thường. Mỗi bộ báo điểm cao nhất của từng ca. Hãy chọn ngưỡng hạn chế kiểm tra không cần thiết cả khi nhóm chọn bộ phát hiện sau khi xem dữ liệu tham chiếu.

[Mở phòng thí nghiệm](https://kimphuctran.github.io/adaptive-intelligence-lab/experiments/alarm-calibration-lab/?lang=vi) · [Tải bản chạy ngoại tuyến](https://github.com/kimphuctran/adaptive-intelligence-lab/raw/refs/heads/master/experiments/alarm-calibration-lab/index.html) · [Xem cách tính](model.js) · [Kiểm tra ví dụ](model.test.js)

## Bản thảo liên quan

*Risk-constrained design of machine-learning alarm policies under finite reference data*  
Kim Phuc Tran · **Đang phản biện**

[![Độ tin cậy rằng tỷ lệ báo động giả nằm trong giới hạn](preview.webp)](https://kimphuctran.github.io/adaptive-intelligence-lab/experiments/alarm-calibration-lab/?lang=vi)

### Bối cảnh nghiên cứu

Từ **2014**, Kim Phuc Tran nghiên cứu giám sát quá trình bằng thống kê và biểu đồ kiểm soát. Mẫu hữu hạn lấy từ quá trình sản xuất bình thường cho biết gì về tỷ lệ báo động giả của bộ phát hiện được chọn?

## Thí nghiệm đầu tiên

So sánh một mô hình cố định với 12 ứng viên trên cùng 200 ca rồi giảm còn 80 ca. Cần thêm bao nhiêu ca không lỗi để ngay cả ngưỡng cao nhất cũng đạt yêu cầu?

Chọn **Ghim để so sánh** trước khi thay đổi tham số. Đối chiếu giá trị đã lưu với giá trị hiện tại phía trên đồ thị. Chọn **Xem kết quả dạng số** để đọc từng điểm, **Xuất CSV** để lưu chuỗi hiện tại và **Lưu JSON** để lưu chi tiết so sánh.

| Kịch bản | Hạng hợp lệ lớn nhất | Cận tin cậy | Số ca tối thiểu | Diễn giải |
|---|---:|---:|---:|---|
| Sàng lọc 12 mô hình | 3 | 97.19% | 107 | Dùng điểm cao thứ 3 làm ngưỡng |
| Ít ca tham chiếu | Không có | 80.18% | 107 | Không hạng nào đạt độ tin cậy yêu cầu |
| Một mô hình cố định | 5 | 97.35% | 59 | Dùng điểm cao thứ 5 làm ngưỡng |

Hạng 3 đạt độ tin cậy 95% với giới hạn báo động giả 5% mỗi ca không lỗi. Sang hạng 4, cận tin cậy giảm xuống 89.14%.

## Câu hỏi nghiên cứu và giả định

Bài tập tách riêng tác động của dữ liệu tham chiếu hạn chế lên thiết kế cảnh báo. Xếp hạng cực đại theo ca giúp nghiên cứu độ bất định giữa các lần triển khai. Bài tập không tái hiện bộ phát hiện hỗn hợp tuần tự hay ước tính thời gian phát hiện lỗi.

```text
X ∼ Binomial(n, α)   ·   C(r) = max(0, 1 − m × Pr[X < r])
```

| Tham số | Phạm vi | Giá trị ban đầu |
|---|---:|---:|
| Ca không có lỗi | 20–500 | 200 |
| Giới hạn báo động giả | 1–10 % | 5 % |
| Số bộ phát hiện ứng viên | 1–30 | 12 |
| Độ tin cậy yêu cầu | 90–99 % | 95 % |

Với mỗi bộ trong m bộ phát hiện cố định, xếp các cực đại của n ca độc lập không lỗi theo thứ tự giảm dần. Phát một cảnh báo nếu cực đại kế tiếp vượt điểm hạng r. Giả định điểm liên tục và điều kiện vận hành ổn định. Các số đo cùng ca có thể phụ thuộc nhau.

Với một bộ phát hiện, X đếm số điểm hiệu chuẩn vượt phân vị tổng thể 1 − α. Nếu X < r, xác suất báo động giả khi triển khai vượt α. Bất đẳng thức hợp cho độ tin cậy đồng thời C trên các mẫu hiệu chuẩn, kể cả khi dùng chung dữ liệu. Số thứ hạng càng lớn thì ngưỡng càng thấp. Trôi dữ liệu hoặc khớp lại mô hình sau hiệu chuẩn có thể làm kết quả mất hiệu lực.

Các số liệu đến từ những kịch bản mô phỏng nhằm minh họa câu hỏi nghiên cứu. Chúng không phải là ước lượng thực nghiệm và chưa chứng minh hiệu quả trong thực tế.

## Chạy và kiểm tra

Lưu `index.html` và mở bằng trình duyệt. Mọi phép tính và thao tác xuất kết quả đều chạy trên máy. Sau khi tải tệp, bạn không cần cài đặt, tạo tài khoản, kết nối Internet hay tải dữ liệu lên máy chủ.

Dùng Node.js từ phiên bản 18 để kiểm tra mô hình, ba kịch bản có sẵn và 81 tổ hợp tham số.

```bash
node model.test.js
node scenarios.test.js
```

Trang ngoại tuyến dùng cùng phép tính với `model.js`. Sau khi sửa mô hình, chạy `node sync.js` để cập nhật bản nhúng. Bảng và ảnh giao diện trong README thể hiện cấu hình ban đầu.

[Khám phá bộ phần mềm nghiên cứu](https://sites.google.com/view/kim-phuc-tran#h.sgnovtza0enc)

[Xem cả 17 phòng thí nghiệm tương tác](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=vi)
