# WEBSITE FULLSTACK BÁN QUẦN ÁO

![Trang chủ Fashion Store trong báo cáo đồ án](docs/images/trang-chu.png)

## Cài đặt môi trường

**1. Clone repository**

```bash
git clone https://github.com/TranNam283/fashion-store-ecommerce.git
cd fashion-store-ecommerce
```

**2. Chạy website bằng Docker**

```bash
docker compose up -d --build
```

| Thành phần | Địa chỉ cục bộ |
| --- | --- |
| Frontend | [http://localhost:3000](http://localhost:3000) |
| Backend API | [http://localhost:8080](http://localhost:8080) |
| MySQL | `localhost:3307` |

MySQL nạp dữ liệu mẫu từ [ecom.sql](ecom.sql) khi tạo volume lần đầu. Xem tiến trình khởi tạo bằng `docker compose logs -f mysql backend`.

**3. Chạy ứng dụng trực tiếp và quản lý cơ sở dữ liệu**

- Chuẩn bị MySQL và nạp [ecom.sql](ecom.sql). Có thể dùng riêng dịch vụ database bằng `docker compose up -d mysql`.
- Tạo `ecomAPI/.env` từ [mẫu cấu hình backend](ecomAPI/.env.example). Đặt `DB_HOST=127.0.0.1` và dùng cổng `3307` nếu lấy MySQL từ Docker Compose. Điền thông tin kết nối và `JWT_SECRET` cho môi trường cục bộ.
- Tạo `eCommerce_Reactjs/.env` từ [mẫu cấu hình frontend](eCommerce_Reactjs/.env.example), với `REACT_APP_BACKEND_URL=http://localhost:8080`.
- Trong hai terminal riêng, chạy `npm ci` rồi `npm start` trong `ecomAPI/` và `eCommerce_Reactjs/`.

## Mục lục

[1. Giới thiệu phần mềm](#1-giới-thiệu-phần-mềm)

&nbsp;&nbsp;[1.1. Tổng quan dự án](#11-tổng-quan-dự-án)

&nbsp;&nbsp;[1.2. Công nghệ sử dụng](#12-công-nghệ-sử-dụng)

&nbsp;&nbsp;[1.3. Thiết kế phần mềm](#13-thiết-kế-phần-mềm)

&nbsp;&nbsp;[1.4. Thiết kế kiến trúc](#14-thiết-kế-kiến-trúc)

[2. Kế hoạch kiểm thử](#2-kế-hoạch-kiểm-thử)

&nbsp;&nbsp;[2.1. Hạng mục được kiểm thử](#21-hạng-mục-được-kiểm-thử)

&nbsp;&nbsp;[2.2. Chiến lược kiểm thử](#22-chiến-lược-kiểm-thử)

[3. Thiết kế kiểm thử](#3-thiết-kế-kiểm-thử)

&nbsp;&nbsp;[3.1. Quy trình thiết kế kiểm thử theo V-Model](#31-quy-trình-thiết-kế-kiểm-thử-theo-v-model)

&nbsp;&nbsp;[3.2. Kỹ thuật thiết kế kiểm thử](#32-kỹ-thuật-thiết-kế-kiểm-thử)

&nbsp;&nbsp;[3.3. Phương pháp thiết kế kiểm thử](#33-phương-pháp-thiết-kế-kiểm-thử)

[4. Báo cáo kiểm thử](#4-báo-cáo-kiểm-thử)

&nbsp;&nbsp;[4.1. Báo cáo trường hợp kiểm thử](#41-báo-cáo-trường-hợp-kiểm-thử)

&nbsp;&nbsp;[4.2. Báo cáo lỗi](#42-báo-cáo-lỗi)

## 1. Giới thiệu phần mềm

### 1.1. Tổng quan dự án

Fashion Store là website bán quần áo trực tuyến với giao diện mua sắm và khu vực quản trị. Khách hàng có thể tìm sản phẩm theo danh mục hoặc nhãn hàng, chọn biến thể, thêm vào giỏ, dùng voucher, thanh toán và theo dõi đơn hàng. Quản trị viên và nhân viên bán hàng xử lý đơn, quản lý hàng hóa và thực hiện các nghiệp vụ theo quyền được cấp.

Đây là đồ án môn Kiểm thử phần mềm do **Trần Hữu Nam** và **Phạm Thanh Phong** thực hiện dưới sự hướng dẫn của **TS. Đỗ Như Tài**.

### 1.2. Công nghệ sử dụng

| Danh mục | Công cụ và công nghệ |
| --- | --- |
| Frontend | React, Redux, React Router, Axios, Sass, CRACO |
| Backend | Node.js, Express, Sequelize, Socket.IO |
| Cơ sở dữ liệu | MySQL 8.4 trong Docker Compose |
| Xác thực và phân quyền | JWT, bcrypt, middleware theo vai trò |
| Thanh toán, vận chuyển và thông báo | COD, VNPAY, PayPal, GHN, Nodemailer |
| Kiểm thử | Jest, React Testing Library, Supertest, Cypress, k6 |
| CI/CD | GitHub Actions |
| Đóng gói và triển khai | Docker Compose, cấu hình Railway trong hai ứng dụng |

### 1.3. Thiết kế phần mềm

### 1.3.1. Bối cảnh kinh doanh

| Nghiệp vụ | Phạm vi |
| --- | --- |
| Danh mục sản phẩm | Duyệt, tìm, lọc, sắp xếp và xem thông tin giá, biến thể, hình ảnh và đánh giá. |
| Giỏ hàng | Thêm sản phẩm theo biến thể, đổi số lượng, xóa mục và tính lại tổng tiền. |
| Đơn hàng và thanh toán | Xác nhận địa chỉ, áp dụng voucher, chọn phương thức thanh toán và theo dõi trạng thái đơn. |
| Vận chuyển | Lưu dữ liệu vận chuyển, nhận cập nhật GHN và theo dõi mã vận đơn trong luồng quản trị. |
| Quản trị | Quản lý sản phẩm, người dùng, nhà cung cấp, phiếu nhập, bài viết và báo cáo. |
| Tương tác | Đánh giá sản phẩm, bình luận bài viết và trao đổi với cửa hàng. |

### 1.3.2. Quy trình nghiệp vụ

**Quy trình xử lý giỏ hàng.** Khách hàng chọn biến thể và số lượng. Hệ thống kiểm tra tồn kho, cập nhật giỏ và tính lại tổng tiền sau khi thay đổi.

![Sơ đồ quy trình xử lý giỏ hàng](docs/images/quy-trinh-gio-hang.png)

**Quy trình đặt hàng và thanh toán.** Khách hàng xác nhận giỏ và thông tin giao hàng, sau đó chọn COD hoặc cổng thanh toán trực tuyến. Hệ thống ghi nhận đơn hàng và kết quả xử lý.

![Sơ đồ quy trình đặt hàng và thanh toán](docs/images/quy-trinh-dat-hang.png)

**Quy trình quản trị hệ thống.** Người dùng đăng nhập để truy cập các chức năng quản trị tương ứng với vai trò.

![Sơ đồ quy trình quản trị hệ thống](docs/images/quy-trinh-quan-tri.png)

### 1.3.3. Use case

**Sơ đồ tổng quan**

![Sơ đồ use case tổng quan](docs/images/use-case-tong-quan.png)

**UC1 · Kiểm soát truy cập**

![Use case đăng nhập, đăng ký và phân quyền](docs/images/use-case-truy-cap.png)

**UC2 · Quản lý sản phẩm**

![Use case duyệt danh mục, quản lý sản phẩm và nhập hàng](docs/images/use-case-san-pham.png)

**UC3 · Quản lý giỏ hàng**

![Use case xem giỏ, thêm, xóa và cập nhật số lượng](docs/images/use-case-gio-hang.png)

**UC4 · Quản lý đơn hàng**

![Use case xem, hủy và cập nhật đơn hàng](docs/images/use-case-don-hang.png)

**UC5 · Quản lý thanh toán**

![Use case thực hiện thanh toán và tra cứu giao dịch](docs/images/use-case-thanh-toan.png)

**UC6 · Đánh giá**

![Use case đánh giá sản phẩm và kiểm duyệt bình luận](docs/images/use-case-danh-gia.png)

**UC7 · Quản lý bài đăng**

![Use case đọc, tìm kiếm và quản lý bài đăng](docs/images/use-case-bai-dang.png)

### 1.3.4. Domain driven design

Mô hình miền biểu diễn các quan hệ từ sản phẩm và biến thể đến giỏ hàng, chi tiết đơn hàng và thanh toán. Miền hỗ trợ gồm người dùng, voucher, đánh giá, bài viết và nhập hàng.

![Mô hình khái niệm của miền bán quần áo](docs/images/mo-hinh-mien.png)

### 1.3.5. Data model

**Mô hình thực thể kết hợp mức khái niệm**

![Mô hình dữ liệu mức khái niệm](docs/images/erd-khai-niem.png)

**Mô hình thực thể kết hợp mức logic**

![Mô hình dữ liệu mức logic](docs/images/erd-logic.png)

**Mô hình vật lý.** Xem [schema và dữ liệu mẫu](ecom.sql), [model Sequelize](ecomAPI/src/models) và [lịch sử migration](ecomAPI/src/migrations).

### 1.4. Thiết kế kiến trúc

### 1.4.1. Sơ đồ khối

React chạy trong trình duyệt và gọi API Express. Ở backend, yêu cầu đi qua route, controller và service trước khi truy cập MySQL qua Sequelize.

![Sơ đồ khối frontend, backend và cơ sở dữ liệu](docs/images/so-do-khoi.png)

```text
eCommerce_Reactjs/
├── src/container/      Trang và luồng nghiệp vụ
├── src/component/      Thành phần giao diện
├── src/services/       Các hàm gọi API
└── cypress/            Kiểm thử end-to-end
ecomAPI/
├── src/route/          Khai báo endpoint
├── src/controllers/    Xử lý yêu cầu HTTP
├── src/services/       Logic nghiệp vụ
├── src/models/         Model Sequelize
├── src/migrations/     Lịch sử thay đổi schema
└── tests/              Kiểm thử unit, API và integration
performance/k6/         Kịch bản kiểm thử tải và áp lực
docs/                   Tài liệu và hình minh họa
```

### 1.4.2. Kiến trúc C4

**C1 · System Context**

![C4 mức ngữ cảnh hệ thống](docs/images/c4-context.png)

**C2 · Container**

![C4 mức container](docs/images/c4-container.png)

**C3 · Component**

![C4 mức thành phần frontend và backend](docs/images/c4-component.png)

**C4 · Code**

![C4 mức mã nguồn cho nghiệp vụ đơn hàng](docs/images/c4-code.png)

**Luồng giao tiếp giữa các thành phần**

![Sơ đồ giao tiếp giữa giao diện, API, cơ sở dữ liệu và dịch vụ ngoài](docs/images/so-do-giao-tiep.png)

### 1.4.3. Sơ đồ triển khai

![Sơ đồ triển khai trong báo cáo đồ án](docs/images/so-do-trien-khai.png)

Môi trường cục bộ chạy ba dịch vụ `frontend`, `backend` và `mysql` trong [Docker Compose](docker-compose.yml). Cấu hình triển khai ứng dụng xem tại [backend Railway](ecomAPI/railway.json) và [frontend Railway](eCommerce_Reactjs/railway.json).

## 2. Kế hoạch kiểm thử

### 2.1. Hạng mục được kiểm thử

Phạm vi đồ án ưu tiên luồng mua hàng và phân quyền. Báo cáo ghi nhận giới hạn về các bài kiểm thử chuyên sâu trên hạ tầng và về độ bao phủ với dịch vụ bên thứ ba.

### 2.1.1. Chức năng

- Kiểm tra xác thực, quyền truy cập theo vai trò và các thao tác quản trị.
- Kiểm tra hiển thị, tìm kiếm, lọc và quản lý sản phẩm.
- Kiểm tra thêm, sửa số lượng và xóa sản phẩm khỏi giỏ hàng.
- Kiểm tra tạo đơn, cập nhật trạng thái, thanh toán và áp dụng voucher.

### 2.1.2. Khả năng sử dụng

Kiểm tra khả năng tìm đến danh mục, giỏ hàng, trang đặt hàng và đơn mua từ các điểm điều hướng chính.

### 2.1.3. Tương thích

Kế hoạch bao gồm trình duyệt phổ biến và các kích thước màn hình desktop, tablet, mobile.

### 2.1.4. Giao diện

Đối chiếu dữ liệu hiển thị, các trường biểu mẫu và thông báo lỗi với thao tác vừa thực hiện.

### 2.1.5. Bảo mật

Kiểm tra các yêu cầu thiếu token, dùng token không hợp lệ hoặc có vai trò không đủ quyền gọi API.

### 2.1.6. Cơ sở dữ liệu

Đối chiếu dữ liệu mẫu, thao tác đọc ghi qua Sequelize, tồn kho và dữ liệu liên quan đến đơn hàng.

### 2.1.7. Hiệu năng

Dùng k6 để đo thời gian phản hồi và tỷ lệ lỗi của các yêu cầu trong kịch bản tải.

### 2.1.8. Tải đồng thời

Kịch bản stress test tăng tốc độ gửi yêu cầu tới API danh sách sản phẩm và theo dõi phản hồi ở các mức tải khác nhau.

### 2.1.9. Hồi quy

Chạy lại bộ test tự động khi thay đổi frontend, backend hoặc workflow.

### 2.1.10. API

Kiểm tra mã phản hồi và dữ liệu của hợp đồng API cho xác thực, sản phẩm, giỏ hàng, đơn hàng, thanh toán, voucher và vận chuyển.

### 2.2. Chiến lược kiểm thử

### 2.2.1. Phương pháp kiểm thử

Nhóm ưu tiên chức năng theo rủi ro nghiệp vụ. Thanh toán, số lượng tồn khi đặt hàng và quyền quản trị được kiểm tra bằng cả tình huống hợp lệ lẫn dữ liệu sai. Dữ liệu giả lập giúp test chạy lặp lại, còn các bài tích hợp MySQL đối chiếu cách các tầng làm việc với schema thực.

### 2.2.2. Loại kiểm thử

- **Chức năng.** Đối chiếu hành vi giao diện, API và dữ liệu với yêu cầu nghiệp vụ.
- **Phi chức năng.** Kiểm tra các mục tiêu về hiệu năng, khả năng sử dụng, tương thích và bảo mật trong phạm vi đồ án.
- **Hồi quy.** Chạy lại bộ test liên quan khi sửa lỗi hoặc thay đổi luồng nghiệp vụ.

### 2.2.3. Cấp độ kiểm thử

| Cấp độ | Cách thực hiện |
| --- | --- |
| Đơn vị | Jest kiểm tra logic xác thực, sản phẩm và đơn hàng. React Testing Library kiểm tra thành phần UI. |
| Tích hợp | Jest và Supertest kiểm tra API. Bộ test MySQL kiểm tra thao tác với dữ liệu thực. |
| Hệ thống | Cypress kiểm tra luồng qua trình duyệt. Smoke test giả lập API và workflow thủ công có bài chạy với backend thật. |
| Chấp nhận | Duyệt các luồng mua hàng và quản trị theo tiêu chí nghiệp vụ. |

![Kim tự tháp kiểm thử tự động trong báo cáo](docs/images/kim-tu-thap-kiem-thu.png)

## 3. Thiết kế kiểm thử

### 3.1. Quy trình thiết kế kiểm thử theo V-Model

![Mô hình V cho thiết kế và thực thi kiểm thử](docs/images/v-model.png)

### 3.1.1. Phân tích yêu cầu

Xác định tiêu chí chấp nhận từ các use case như tìm sản phẩm, mua hàng và quản trị đơn.

### 3.1.2. Phân tích hệ thống

Xác định các luồng cần kiểm tra qua trình duyệt, từ mở trang đến đăng nhập, duyệt sản phẩm và mở giỏ.

### 3.1.3. Phân tích kiến trúc

Xác định các điểm tích hợp giữa giao diện, API, MySQL và dịch vụ thanh toán hoặc vận chuyển.

### 3.1.4. Phân tích module

Xác định đầu vào và đầu ra cho từng đơn vị logic, chẳng hạn kiểm tra dữ liệu đơn, tính tổng và tính giảm giá.

### 3.1.5. Kiểm thử đơn vị

Kiểm tra từng hàm hoặc thành phần với dữ liệu hợp lệ, dữ liệu sai và giá trị biên.

### 3.1.6. Kiểm thử tích hợp

Dùng Jest, Supertest và bộ test MySQL để kiểm tra giao tiếp giữa các tầng.

### 3.1.7. Kiểm thử hệ thống

Thực thi các luồng người dùng qua trình duyệt bằng Cypress.

### 3.1.8. Kiểm thử chấp nhận

Đối chiếu các luồng chính với tiêu chí nghiệp vụ đã xác định khi phân tích yêu cầu.

### 3.2. Kỹ thuật thiết kế kiểm thử

### 3.2.1. Kiểm thử hộp đen

| Kỹ thuật | Áp dụng |
| --- | --- |
| Phân vùng tương đương | Chọn dữ liệu đăng nhập đại diện cho thông tin hợp lệ, sai định dạng, sai mật khẩu và thiếu trường. |
| Giá trị biên | Kiểm tra số lượng sản phẩm ở mức 0, 1, số lượng tồn và vượt tồn. |
| Bảng quyết định | Kết hợp token và vai trò để xác định yêu cầu nào được truy cập API bảo vệ. |
| Chuyển trạng thái | Kiểm tra các lần cập nhật trạng thái đơn và trường hợp hủy theo vòng đời trong đặc tả. |

### 3.2.2. Kiểm thử hộp trắng

Báo cáo minh họa cách phân tích đồ thị dòng điều khiển của phép tính tổng đơn có voucher. Các trường hợp mẫu gồm danh sách rỗng, đơn không có voucher, giảm theo phần trăm và giảm số tiền cố định.

![Đồ thị dòng điều khiển mẫu của phép tính tổng đơn có voucher](docs/images/do-thi-dong-dieu-khien.png)

### 3.3. Phương pháp thiết kế kiểm thử

### 3.3.1. Kiểm thử thủ công

Nhóm kiểm tra giao diện, trạng thái lỗi, điều hướng và các bước trong luồng đặt hàng. Báo cáo cũng mô tả việc dùng GenAI để gợi ý ca kiểm thử, sau đó rà lại bước thao tác và kết quả mong đợi theo nghiệp vụ.

### 3.3.2. Kiểm thử tự động

| Mục đích | Vị trí chạy | Lệnh |
| --- | --- | --- |
| Unit, API và integration backend | `ecomAPI/` | `npm test -- --runInBand` |
| Integration với MySQL | `ecomAPI/` | `npm run test:db` |
| Unit và component frontend | `eCommerce_Reactjs/` | `npm test -- --watchAll=false` |
| E2E qua trình duyệt | `eCommerce_Reactjs/` | `npm run cy:run` |
| Stress test danh mục sản phẩm | Thư mục gốc | `k6 run performance/k6/stress-test.js` |

Để chạy test MySQL, tạo `ecomAPI/.env.test` hoặc truyền biến môi trường trỏ tới database kiểm thử đã nạp dữ liệu mẫu. Khi chạy Cypress cục bộ, khởi động frontend tại cổng `3000`. Lệnh Cypress mặc định chạy các spec trong cấu hình, gồm cả spec cần backend thật. GitHub Actions chọn riêng bốn spec smoke và dùng Electron.

**Pipeline trên GitHub Actions**

- [Frontend CI/CD](.github/workflows/frontend-ci.yml) chạy unit test, Cypress smoke và build production.
- [Backend CI/CD](.github/workflows/backend-ci.yml) chạy unit test, integration và kiểm tra với MySQL.
- [E2E với backend thật](.github/workflows/e2e-real-backend.yml) chạy theo yêu cầu với Docker Compose và Cypress.

![Pipeline frontend minh họa trong báo cáo](docs/images/ci-frontend.png)

![Pipeline backend minh họa trong báo cáo](docs/images/ci-backend.png)

## 4. Báo cáo kiểm thử

### 4.1. Báo cáo trường hợp kiểm thử

### 4.1.1. Giới thiệu

Báo cáo đồ án ghi nhận **90 trường hợp kiểm thử** theo baseline TC01–TC90. Trong số đó, **78 đã triển khai và đạt**, còn **12** ở mức kế hoạch.

| Hạng mục | Đã thiết kế | Đạt |
| --- | ---: | ---: |
| Kiểm soát truy cập | 21 | 17 |
| Sản phẩm | 24 | 24 |
| Giỏ hàng | 8 | 7 |
| Đơn hàng | 17 | 17 |
| Thanh toán | 4 | 4 |
| Voucher và khuyến mãi | 8 | 8 |
| Hệ thống E2E | 6 | 0 |
| Phi chức năng | 2 | 1 |
| **Tổng cộng** | **90** | **78** |

### 4.1.2. Thống kê kết quả thực thi

Ảnh chụp kết quả Jest backend trong báo cáo ghi nhận **116 test**, gồm **109 đạt**, **0 thất bại** và **7 chưa chạy**. Bộ test Jest và baseline TC01–TC90 có cách đếm riêng.

![Kết quả Jest backend tại thời điểm báo cáo](docs/images/ket-qua-kiem-thu.png)

Lần chạy trên `main` sau khi merge PR #10 đã hoàn tất thành công. Frontend ghi nhận **13 unit test**, **5 Cypress test** và build production thành công. [Frontend CI](https://github.com/TranNam283/fashion-store-ecommerce/actions/runs/46222772874) · [Backend CI](https://github.com/TranNam283/fashion-store-ecommerce/actions/runs/46222772943)

### 4.2. Báo cáo lỗi

### 4.2.1. Phân loại lỗi theo mức độ nghiêm trọng

| Mã | Mức độ | Lỗi ghi nhận trong báo cáo | Hướng xử lý |
| --- | --- | --- | --- |
| D-01 | High | Tên bảng MySQL dùng kiểu chữ khác nhau giữa dữ liệu mẫu và Sequelize trên Linux. | Đồng bộ cách tham chiếu tên bảng và cấu hình MySQL cho môi trường kiểm thử. |
| D-02 | Medium | Smoke test Cypress phát sinh lỗi mạng khi một số API nền chưa được giả lập. | Bổ sung intercept cho các API nền mà luồng smoke gọi tới. |

### 4.2.2. Thống kê lỗi

Báo cáo ghi nhận hai lỗi đã xử lý trong phạm vi đồ án, gồm một lỗi High và một lỗi Medium. Biểu đồ dưới đây phản ánh kỳ báo cáo.

![Số lỗi theo mức độ nghiêm trọng trong báo cáo](docs/images/thong-ke-loi.png)

Khi phát hiện lỗi mới, nhóm ghi lại bước tái hiện và bằng chứng, phân loại mức độ, sửa nguyên nhân, rồi chạy lại test liên quan và test hồi quy. Xem [tài liệu vấn đáp và cách chạy kiểm thử](docs/VAN_DAP_PREP.md).
