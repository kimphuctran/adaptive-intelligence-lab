# Trí tuệ thích ứng

[English](README.md) · [Français](README.fr.md) · [Nederlands](README.nl.md) · **Tiếng Việt**

[Kim Phuc Tran](https://sites.google.com/view/kim-phuc-tran) · ENSAIT, Université de Lille · GEMTEX

## Máy phân loại có biết khi nào nên dùng camera của mình không?

Cứ bốn kiện thì một kiện cần đi tuyến khác. Máy phân loại có thể chọn ngay tuyến thường hoặc trả phí đọc nhãn. Camera đôi lúc bị mờ do hơi nước. Phép tự kiểm tra có thể sai nhưng giúp máy đánh giá khả năng đọc nhãn.

[Mở phòng thí nghiệm](https://kimphuctran.github.io/adaptive-intelligence-lab/?lang=vi) · [Tải bản chạy ngoại tuyến](https://github.com/kimphuctran/adaptive-intelligence-lab/raw/refs/heads/master/index.html) · [Xem cách tính](model.js) · [Kiểm tra ví dụ](model.test.js)

## Bản thảo liên quan

*Adaptive intelligence as the regulation of accessible consequences: a contextual and causal account of cognitive self-modelling*  
Kim Phuc Tran · **Đang phản biện**

[![Chi phí kỳ vọng theo tình trạng camera](preview.webp)](https://kimphuctran.github.io/adaptive-intelligence-lab/?lang=vi)

### Bối cảnh nghiên cứu

Hướng nghiên cứu về sai số đo và giám sát thống kê bắt đầu từ **2014**. Điều gì thay đổi khi người ra quyết định có thể đánh giá độ tin cậy của quan sát hiện có trước khi trả tiền cho phép đo tiếp theo?

## Thí nghiệm đầu tiên

Đặt độ chính xác tự kiểm tra ở 50% rồi 100%. Mỗi lần máy đi theo đường tham chiếu nào? Thay đổi chi phí quét đến khi tín hiệu không còn ảnh hưởng đến quyết định.

Chọn **Ghim để so sánh** trước khi thay đổi tham số. Đối chiếu giá trị đã lưu với giá trị hiện tại phía trên đồ thị. Chọn **Xem kết quả dạng số** để đọc từng điểm, **Xuất CSV** để lưu chuỗi hiện tại và **Lưu JSON** để lưu chi tiết so sánh.

| Kịch bản | Tỷ lệ quét | Chi phí kỳ vọng | Giá trị tín hiệu | Diễn giải |
|---|---:|---:|---:|---|
| Quét có chọn lọc | 58.00% | 17.82 | 7.18 | Chỉ quét khi camera có vẻ rõ |
| Đọc mọi nhãn | 100.00% | 10.20 | 0.00 | Đọc mọi nhãn |
| Quét tốn kém | 0.00% | 25.00 | 0.00 | Đi tuyến thường mà không quét |

Bỏ qua tình trạng camera tốn 25.00 điểm mỗi kiện. Khi tự kiểm tra, máy quét 58.00% số kiện. Biết chính xác tình trạng camera sẽ đưa chi phí kỳ vọng về 16.00 điểm.

## Câu hỏi nghiên cứu và giả định

Trí tuệ thích ứng bao gồm lựa chọn thông tin cần tìm. Khi tác nhân mô hình hóa khả năng cảm nhận của chính mình, giá trị kỳ vọng của quan sát mới thay đổi dù cơ cấu kiện hàng không đổi.

```text
Scan if c + 100(1 − a) < 25   ·   Expected cost = Σ P(flag) × min(25, c + 100(1 − a))
```

| Tham số | Phạm vi | Giá trị ban đầu |
|---|---:|---:|
| Camera bị mờ | 0–100 % | 40 % |
| Độ chính xác khi mờ | 50–95 % | 58 % |
| Độ chính xác tự kiểm tra | 50–100 % | 90 % |
| Chi phí quét | 0–30 điểm | 6 điểm |

Đi sai tuyến tốn 100 điểm. Không quét thì tuyến thường tốn trung bình 25 điểm. Camera rõ đọc đúng 96%. Sai số đối xứng giữa các tuyến. Mỗi lần quét tùy chọn tốn c điểm và a là độ chính xác kỳ vọng theo kết quả tự kiểm tra.

Tự kiểm tra miễn phí nhận diện hai trạng thái với cùng xác suất. Máy biết các tỷ lệ này và cơ cấu trạng thái. Quy tắc gộp bỏ qua tín hiệu. Thông tin hoàn hảo chỉ cho biết tình trạng camera. Khi chi phí bằng nhau, máy bỏ quét. Quyết định giả lập này không hàm ý gì về trải nghiệm có ý thức.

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

## Các thí nghiệm liên quan trong kho này

- [Hiệu chuẩn cảnh báo](https://kimphuctran.github.io/adaptive-intelligence-lab/experiments/alarm-calibration-lab/?lang=vi) · Cần bao nhiêu bằng chứng trước khi lắp cảnh báo bảo trì? [Mã nguồn và giả định](https://github.com/kimphuctran/adaptive-intelligence-lab/tree/master/experiments/alarm-calibration-lab)  
  Bản thảo liên quan · [*Risk-constrained design of machine-learning alarm policies under finite reference data*](https://github.com/kimphuctran/adaptive-intelligence-lab/tree/master/experiments/alarm-calibration-lab#related-manuscript)

[Xem cả 17 phòng thí nghiệm tương tác](https://kimphuctran.github.io/public-investment-lab/experiments/?lang=vi)
