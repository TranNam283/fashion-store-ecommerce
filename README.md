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

&nbsp;&nbsp;&nbsp;&nbsp;[1.4.3. Sơ đồ trình tự](#143-sơ-đồ-trình-tự-sequence)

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

```mermaid
flowchart TD
    A["Chọn biến thể và số lượng"] -->|Gửi yêu cầu| B["Kiểm tra dữ liệu và tồn kho"]
    B -->|Vượt số lượng khả dụng| C["Thông báo số lượng còn lại"]
    B -->|Còn đủ hàng| D["Thêm mục hoặc cập nhật số lượng"]
    D -->|Đã lưu| E["Tải lại giỏ hàng và tổng tiền"]
    E -->|Chọn xóa| F["Xóa mục đã chọn"]
    F -->|Đã xóa| E
```

**Quy trình đặt hàng và thanh toán.** Khách hàng xác nhận giỏ và thông tin giao hàng, sau đó chọn COD hoặc cổng thanh toán trực tuyến. Hệ thống ghi nhận đơn hàng và kết quả xử lý.

```mermaid
flowchart TD
    A["Kiểm tra giỏ và chọn địa chỉ"] -->|Xác nhận thông tin giao hàng| B["Chọn phương thức thanh toán"]
    B -->|Thanh toán khi nhận hàng| C["Gửi yêu cầu tạo đơn"]
    B -->|Thanh toán trực tuyến| D["Chuyển sang cổng thanh toán"]
    D -->|Quay lại từ cổng thanh toán| E["Xử lý kết quả thanh toán"]
    E -->|Được xác nhận| C
    E -->|Xác nhận thất bại| F["Hiển thị kết quả hoặc dừng tạo đơn"]
    C -->|Ghi dữ liệu thành công| G["Hiển thị đơn mua"]
```

**Quy trình quản trị hệ thống.** Người dùng đăng nhập để truy cập các chức năng quản trị tương ứng với vai trò.

```mermaid
flowchart TD
    A["Đăng nhập"] -->|Gửi thông tin tài khoản| B["Kiểm tra mật khẩu và vai trò"]
    B -->|Quản trị viên hoặc nhân viên bán hàng| C["Mở khu vực quản trị"]
    B -->|Tài khoản khách hàng| D["Về trang cửa hàng"]
    B -->|Thông tin không hợp lệ| E["Hiển thị lỗi đăng nhập"]
    C -->|Chọn nghiệp vụ| F["Sản phẩm, đơn hàng hoặc nhập hàng"]
    F -->|Gửi thao tác| G["API xử lý theo quyền của chức năng"]
```

### 1.3.3. Use case

**Sơ đồ tổng quan**

```mermaid
flowchart LR
    K(["Khách hàng"])
    N(["Nhân viên bán hàng"])
    Q(["Quản trị viên"])
    U["Tài khoản và quyền truy cập"]
    S["Danh mục sản phẩm"]
    G["Giỏ hàng và thanh toán"]
    D["Đơn hàng"]
    B["Bài viết và đánh giá"]
    K -->|Đăng nhập| U
    K -->|Duyệt sản phẩm| S
    K -->|Mua hàng| G
    K -->|Theo dõi| D
    K -->|Tương tác| B
    N -->|Cập nhật hàng hóa| S
    N -->|Xử lý đơn| D
    Q -->|Quản lý tài khoản| U
    Q -->|Quản lý sản phẩm| S
    Q -->|Theo dõi và xử lý| D
    Q -->|Quản lý nội dung| B
```

**UC1 · Kiểm soát truy cập**

```mermaid
flowchart LR
    K(["Khách hàng"]) -->|Tạo tài khoản| A["Đăng ký"]
    K -->|Dùng tài khoản| B["Đăng nhập"]
    Q(["Nhân viên và quản trị viên"]) -->|Dùng tài khoản| B
    B -->|Đăng nhập hợp lệ| C["Điều hướng theo vai trò"]
    A -->|Xác minh thông tin đăng ký| D["Xác thực liên hệ"]
```

**UC2 · Quản lý sản phẩm**

```mermaid
flowchart LR
    K(["Khách hàng"]) -->|Tìm theo nhu cầu| A["Tìm kiếm, lọc và xem chi tiết"]
    N(["Nhân viên bán hàng"]) -->|Xử lý hàng hóa| B["Cập nhật sản phẩm và nhập hàng"]
    Q(["Quản trị viên"]) -->|Cấu hình danh mục| C["Quản lý danh mục và nhãn hàng"]
    Q -->|Xử lý hàng hóa| B
```

**UC3 · Quản lý giỏ hàng**

```mermaid
flowchart LR
    K(["Khách hàng"]) -->|Mở giỏ| A["Xem các mục đã chọn"]
    K -->|Chọn biến thể hoặc đổi số lượng| B["Thêm hoặc cập nhật mục"]
    B -->|Kiểm tra trước khi lưu| D["Đối chiếu tồn kho"]
    K -->|Bỏ mặt hàng| C["Xóa mục khỏi giỏ"]
```

**UC4 · Quản lý đơn hàng**

```mermaid
flowchart LR
    K(["Khách hàng"]) -->|Theo dõi đơn đã mua| A["Xem đơn và chi tiết"]
    K -->|Yêu cầu hủy| B["Hủy đơn"]
    N(["Nhân viên và quản trị viên"]) -->|Theo dõi đơn| C["Xem danh sách đơn"]
    N -->|Xử lý đơn| D["Cập nhật trạng thái"]
```

**UC5 · Quản lý thanh toán**

```mermaid
flowchart LR
    K(["Khách hàng"]) -->|Chọn phương thức| A["COD, PayPal hoặc VNPAY"]
    A -->|Xử lý kết quả| B["Ghi nhận thanh toán"]
    N(["Nhân viên và quản trị viên"]) -->|Xem đơn đã thanh toán| C["Tra cứu thông tin giao dịch"]
```

**UC6 · Đánh giá**

```mermaid
flowchart LR
    K(["Khách hàng"]) -->|Chia sẻ nhận xét| A["Đánh giá sản phẩm"]
    K -->|Trao đổi trên bài viết| B["Bình luận"]
    N(["Nhân viên và quản trị viên"]) -->|Xử lý phản hồi| C["Phản hồi hoặc quản lý bình luận"]
```

**UC7 · Quản lý bài đăng**

```mermaid
flowchart LR
    K(["Khách hàng"]) -->|Đọc nội dung| A["Xem danh sách và chi tiết bài viết"]
    Q(["Quản trị viên"]) -->|Biên tập nội dung| B["Thêm, sửa hoặc xóa bài viết"]
    Q -->|Phân loại bài viết| C["Quản lý chủ đề"]
```

### 1.3.4. Domain driven design

Mô hình miền biểu diễn các quan hệ từ sản phẩm và biến thể đến giỏ hàng, chi tiết đơn hàng và thanh toán. Miền hỗ trợ gồm người dùng, voucher, đánh giá, bài viết và nhập hàng.

```mermaid
flowchart TD
    A["Danh mục sản phẩm"] -->|Cung cấp biến thể cho| B["Giỏ hàng"]
    B -->|Chuyển mục đã chọn thành| C["Đơn hàng"]
    D["Tài khoản và địa chỉ"] -->|Xác định người mua và nơi giao| C
    E["Voucher"] -->|Áp dụng ưu đãi cho| C
    C -->|Ghi nhận kết quả| F["Thanh toán"]
    C -->|Theo dõi giao nhận| G["Vận chuyển"]
    H["Phiếu nhập"] -->|Ghi nhận hàng nhập cho| A
```

### 1.3.5. Data model

**Mô hình thực thể kết hợp mức khái niệm**

```mermaid
flowchart TD
    A["Người dùng"] -->|Lưu nhiều| B["Địa chỉ"]
    A -->|Có các mục| C["Giỏ hàng"]
    B -->|Dùng giao cho| D["Đơn hàng"]
    D -->|Gồm nhiều| E["Chi tiết đơn hàng"]
    F["Sản phẩm"] -->|Có các biến thể| G["Biến thể theo kích cỡ"]
    G -->|Được chọn trong| C
    G -->|Được ghi trong| E
    H["Voucher"] -->|Có thể áp dụng cho| D
```

**Mô hình thực thể kết hợp mức logic**

```mermaid
erDiagram
    direction TB
    User ||..o{ AddressUser : "lưu địa chỉ"
    User ||..o{ ShopCart : "có mục giỏ hàng"
    Product ||..o{ ProductDetail : "có mẫu"
    ProductDetail ||..o{ ProductImage : "có ảnh"
    ProductDetail ||..o{ ProductDetailSize : "có kích cỡ"
    ProductDetailSize ||..o{ ShopCart : "được chọn trong giỏ"
    ProductDetailSize ||..o{ OrderDetail : "được đặt mua"
    AddressUser ||..o{ OrderProduct : "được chọn để giao hàng"
    OrderProduct ||..o{ OrderDetail : "gồm các dòng hàng"
    Voucher |o..o{ OrderProduct : "được áp dụng"
    User ||..o{ VoucherUsed : "nhận voucher"
    Voucher ||..o{ VoucherUsed : "ghi nhận lượt dùng"
    OrderProduct {
        int id PK
        int addressUserId
        int voucherId
        string statusId
        json shippingData
    }
    OrderDetail {
        int id PK
        int orderId
        int productId
        int quantity
        bigint realPrice
    }
    ShopCart {
        int id PK
        int userId
        int productdetailsizeId
        int quantity
    }
```

**Mô hình vật lý.** Xem [schema và dữ liệu mẫu](ecom.sql), [model Sequelize](ecomAPI/src/models) và [lịch sử migration](ecomAPI/src/migrations).

### 1.4. Thiết kế kiến trúc

### 1.4.1. Sơ đồ khối

React chạy trong trình duyệt và gọi API Express. Ở backend, yêu cầu đi qua route, controller và service trước khi truy cập MySQL qua Sequelize.

```mermaid
flowchart LR
    A(["Người dùng"]) -->|Mở website| B["React"]
    B <-->|Yêu cầu HTTP và phản hồi JSON| C["Express"]
    C -->|Đọc ghi qua Sequelize| D[("MySQL")]
```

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

```mermaid
flowchart TD
    K(["Khách hàng"]) -->|Duyệt, mua hàng và theo dõi đơn| S["Fashion Store"]
    Q(["Nhân viên và quản trị viên"]) -->|Quản lý hàng hóa và đơn hàng| S
    S -->|Khởi tạo hoặc xác nhận giao dịch| P["PayPal và VNPAY"]
    S -->|Tạo và tra cứu vận đơn| G["Giao Hàng Nhanh"]
    G -->|Gửi cập nhật trạng thái giao hàng| S
    S -->|Gửi thư xác thực hoặc thông báo| M["Dịch vụ email"]
```

**C2 · Container**

```mermaid
flowchart TD
    U(["Người dùng"]) -->|Sử dụng trình duyệt| F["Ứng dụng React"]
    F -->|Gọi API qua HTTP| B["Máy chủ Node.js và Express"]
    F <-->|Gửi và nhận sự kiện trò chuyện| S["Socket.IO"]
    B -->|Truy vấn bằng Sequelize| D[("MySQL")]
    B <-->|Trao đổi dữ liệu thanh toán| P["PayPal và VNPAY"]
    F -->|Lấy thông tin giao hàng| G["GHN"]
    G -->|Gửi webhook| B
```

**C3 · Component**

```mermaid
flowchart TD
    P["Trang và thành phần React"] -->|Yêu cầu dữ liệu| A["Module gọi API trên frontend"]
    A -->|Gửi HTTP| R["Router Express"]
    R -->|Xác thực tuyến yêu cầu token| M["Middleware JWT"]
    M -->|Cho phép yêu cầu hợp lệ| C["Controller"]
    R -->|Chuyển tiếp tuyến công khai| C
    C -->|Gọi nghiệp vụ| S["Service"]
    S -->|Đọc và ghi model| O["Sequelize"]
    O -->|Truy vấn| D[("MySQL")]
```

**C4 · Code**

```mermaid
flowchart TD
    A["OrderHomePage.js"] -->|Gọi hàm đặt hàng| B["orderService.js · frontend"]
    B -->|Gửi yêu cầu tạo đơn| C["orderRoutes.js"]
    C -->|Xác thực và chuyển yêu cầu| D["orderController.js"]
    D -->|Chuyển địa chỉ và danh sách hàng| E["orderService.js · backend"]
    E -->|Lưu đơn và các dòng hàng| F["OrderProduct và OrderDetail"]
    E -->|Dọn giỏ sau khi tạo đơn| G["ShopCart"]
    E -->|Đánh dấu voucher đã dùng| H["VoucherUsed"]
```

**Luồng giao tiếp giữa các thành phần**

```mermaid
flowchart TD
    F["Trình duyệt"] -->|Gửi dữ liệu JSON qua HTTP| A["Express API"]
    A -->|Trao đổi dữ liệu qua SQL| D[("MySQL")]
    F <-->|Trao đổi sự kiện thời gian thực| W["Socket.IO"]
    F -->|Chuyển hướng người dùng thanh toán| V["Cổng thanh toán"]
    V -->|Đưa trình duyệt về trang kết quả| F
    F -->|Gửi dữ liệu kết quả để xác nhận| A
    G["GHN"] -->|Đẩy sự kiện giao hàng qua webhook| A
```

### 1.4.3. Sơ đồ trình tự (Sequence)

Mũi tên liền biểu thị yêu cầu hoặc thao tác. Mũi tên nét đứt biểu thị dữ liệu hoặc kết quả trả về. Mỗi sơ đồ tập trung vào một luồng chính trong mã nguồn.

#### Quản lý sản phẩm

```mermaid
%%{init: {"sequence":{"width":105,"actorMargin":28,"mirrorActors":false,"wrap":true}}}%%
sequenceDiagram
    actor U as Người dùng
    participant F as Giao diện React
    participant A as API sản phẩm
    participant S as Dịch vụ sản phẩm
    participant D as MySQL
    U->>F: Mở cửa hàng, tìm hoặc lọc sản phẩm
    F->>A: Yêu cầu danh sách theo bộ lọc
    A->>S: Chuyển tiêu chí và phân trang
    S->>D: Đọc sản phẩm và dữ liệu liên quan
    D-->>S: Trả dữ liệu danh mục
    S-->>A: Trả danh sách và số lượng
    A-->>F: Trả dữ liệu sản phẩm
    F-->>U: Hiển thị kết quả
    U->>F: Mở một sản phẩm
    F->>A: Yêu cầu chi tiết theo mã
    A->>S: Tra thông tin sản phẩm
    S->>D: Đọc mẫu, kích cỡ và hình ảnh
    D-->>S: Trả dữ liệu chi tiết
    S-->>A: Trả thông tin hiển thị
    A-->>F: Trả chi tiết sản phẩm
    F-->>U: Hiển thị trang chi tiết
    opt Nhân viên hoặc quản trị viên sửa sản phẩm
        U->>F: Lưu thay đổi
        F->>A: Gửi thông tin kèm JWT
        A->>A: Xác thực quyền quản lý sản phẩm
        A->>S: Cập nhật thông tin
        S->>D: Lưu sản phẩm
        D-->>S: Trả kết quả lưu
        S-->>A: Trả trạng thái cập nhật
        A-->>F: Trả kết quả
        F-->>U: Thông báo kết quả cập nhật
    end
```

[Mã route sản phẩm](ecomAPI/src/route/productRoutes.js) · [Dịch vụ sản phẩm](ecomAPI/src/services/productService.js)

#### Quản lý giỏ hàng

```mermaid
%%{init: {"sequence":{"width":105,"actorMargin":28,"mirrorActors":false,"wrap":true}}}%%
sequenceDiagram
    actor K as Khách hàng
    participant F as Giao diện giỏ hàng
    participant A as API giỏ hàng
    participant S as Dịch vụ giỏ hàng
    participant D as MySQL
    K->>F: Chọn biến thể và số lượng
    F->>A: Thêm mục hoặc đổi số lượng kèm JWT
    A->>A: Xác thực người dùng
    A->>S: Chuyển thông tin mục giỏ
    S->>D: Đọc mục, phiếu nhập và đơn hàng
    D-->>S: Trả dữ liệu tính tồn kho
    alt Số lượng vượt tồn kho
        S-->>A: Trả số lượng còn lại
        A-->>F: Trả lỗi nghiệp vụ
        F-->>K: Hiển thị thông báo hết số lượng
    else Còn đủ hàng
        S->>D: Thêm mục hoặc lưu số lượng mới
        D-->>S: Xác nhận lưu
        S-->>A: Trả kết quả thành công
        A-->>F: Xác nhận đã cập nhật
        F->>A: Yêu cầu danh sách giỏ hàng
        A->>S: Đọc giỏ đang hoạt động
        S->>D: Đọc mục và chi tiết sản phẩm
        D-->>S: Trả dữ liệu các mục
        S-->>A: Trả danh sách giỏ hàng
        A-->>F: Trả giỏ hàng đã cập nhật
        F-->>K: Hiển thị các mục và tổng tiền
    end
```

[Mã gọi API giỏ hàng](eCommerce_Reactjs/src/action/ShopCartAction.js) · [Dịch vụ giỏ hàng](ecomAPI/src/services/shopCartService.js)

#### Quản lý thanh toán qua VNPAY

```mermaid
%%{init: {"sequence":{"width":105,"actorMargin":28,"mirrorActors":false,"wrap":true}}}%%
sequenceDiagram
    actor K as Khách hàng
    participant F as Giao diện thanh toán
    participant A as API đơn hàng
    participant V as Cổng VNPAY
    participant D as MySQL
    K->>F: Chọn thanh toán qua VNPAY
    F->>A: Yêu cầu liên kết thanh toán kèm JWT
    A->>A: Tạo và ký tham số giao dịch
    A-->>F: Trả liên kết đã ký
    F->>F: Lưu tạm thông tin đặt hàng
    F->>V: Chuyển hướng sang cổng thanh toán
    K->>V: Thao tác thanh toán
    V-->>F: Đưa trình duyệt về trang kết quả
    F->>A: Gửi tham số kết quả để xác minh chữ ký
    A-->>F: Trả kết quả xác minh
    alt Chữ ký hợp lệ và còn dữ liệu đặt hàng
        F->>A: Gửi yêu cầu ghi nhận đơn đã thanh toán
        A->>D: Lưu đơn, chi tiết và dữ liệu giao dịch
        D-->>A: Xác nhận lưu
        A-->>F: Trả kết quả tạo đơn
        F-->>K: Thông báo và mở danh sách đơn
    else Xác minh không đạt
        F->>F: Dừng bước tạo đơn
    end
```

[Mã trang thanh toán](eCommerce_Reactjs/src/container/Order/VnpayPaymentPage.js) · [Mã trang kết quả](eCommerce_Reactjs/src/container/Order/VnpayPaymentSuccess.js) · [Dịch vụ đơn hàng](ecomAPI/src/services/orderService.js)

#### Quản lý đơn hàng

```mermaid
%%{init: {"sequence":{"width":105,"actorMargin":28,"mirrorActors":false,"wrap":true}}}%%
sequenceDiagram
    actor K as Khách hàng
    participant F as Giao diện React
    participant A as API đơn hàng
    participant S as Dịch vụ đơn hàng
    participant D as MySQL
    K->>F: Xác nhận đơn thanh toán khi nhận hàng
    F->>A: Gửi địa chỉ, phí giao và dòng hàng
    A->>A: Xác thực JWT và lấy mã người dùng
    A->>S: Chuyển dữ liệu tạo đơn
    S->>D: Tạo đơn trạng thái S3 và lưu chi tiết
    D-->>S: Trả kết quả ghi đơn
    S->>D: Dọn giỏ và ghi lượt dùng voucher nếu có
    D-->>S: Xác nhận cập nhật
    S-->>A: Trả kết quả đặt hàng
    A-->>F: Xác nhận đã tạo đơn
    F-->>K: Thông báo và mở đơn mua
    K->>F: Xem danh sách đơn của mình
    F->>A: Yêu cầu danh sách theo người dùng
    A->>S: Tải lịch sử đơn hàng
    S->>D: Đọc đơn và dữ liệu liên quan
    D-->>S: Trả lịch sử đơn
    S-->>A: Trả các đơn đã mua
    A-->>F: Trả danh sách để hiển thị
    F-->>K: Hiển thị đơn và trạng thái
```

[Mã trang đặt hàng](eCommerce_Reactjs/src/container/Order/OrderHomePage.js) · [Mã route đơn hàng](ecomAPI/src/route/orderRoutes.js)

#### Quản lý sổ địa chỉ

```mermaid
%%{init: {"sequence":{"width":105,"actorMargin":28,"mirrorActors":false,"wrap":true}}}%%
sequenceDiagram
    actor K as Khách hàng
    participant F as Giao diện địa chỉ
    participant A as API địa chỉ
    participant S as Dịch vụ địa chỉ
    participant D as MySQL
    K->>F: Mở danh sách địa chỉ
    F->>A: Gửi yêu cầu theo người dùng kèm JWT
    A->>A: Xác thực người dùng
    A->>S: Yêu cầu đọc danh sách
    S->>D: Truy vấn địa chỉ theo mã người dùng
    D-->>S: Trả các địa chỉ đã lưu
    S-->>A: Trả danh sách địa chỉ
    A-->>F: Trả dữ liệu
    F-->>K: Hiển thị danh sách
    K->>F: Lưu địa chỉ mới, sửa hoặc xóa địa chỉ
    F->>A: Gửi thao tác đã chọn kèm JWT
    A->>S: Chuyển thao tác tạo, sửa hoặc xóa
    S->>D: Ghi thay đổi địa chỉ
    D-->>S: Trả kết quả ghi
    S-->>A: Trả kết quả thao tác
    A-->>F: Trả phản hồi
    F-->>K: Cập nhật danh sách hoặc hiển thị lỗi
```

[Mã giao diện sổ địa chỉ](eCommerce_Reactjs/src/container/User/AddressUser.js) · [Dịch vụ địa chỉ](ecomAPI/src/services/addressUserService.js)

#### Kiểm soát truy cập

```mermaid
%%{init: {"sequence":{"width":105,"actorMargin":28,"mirrorActors":false,"wrap":true}}}%%
sequenceDiagram
    actor U as Người dùng
    participant F as Giao diện React
    participant A as API Express
    participant S as Dịch vụ tài khoản
    participant D as MySQL
    U->>F: Nhập email và mật khẩu
    F->>A: Gửi thông tin đăng nhập
    A->>S: Yêu cầu xác thực tài khoản
    S->>D: Tra tài khoản đang hoạt động
    D-->>S: Trả dữ liệu tài khoản
    S->>S: So sánh mật khẩu bằng bcrypt
    alt Thông tin hợp lệ
        S-->>A: Trả thông tin đã lọc và JWT
        A-->>F: Trả kết quả đăng nhập
        F->>F: Lưu phiên và điều hướng theo vai trò
        F-->>U: Hiển thị cửa hàng hoặc khu vực quản trị
        F->>A: Gọi tuyến bảo vệ kèm JWT
        A->>A: Kiểm tra token và quyền của tuyến
        A-->>F: Trả dữ liệu hoặc từ chối yêu cầu
    else Tài khoản hoặc mật khẩu không hợp lệ
        S-->>A: Trả lỗi đăng nhập
        A-->>F: Trả thông báo lỗi
        F-->>U: Hiển thị lỗi đăng nhập
    end
```

[Mã giao diện đăng nhập](eCommerce_Reactjs/src/container/Login/LoginWebPage.js) · [Dịch vụ tài khoản](ecomAPI/src/services/userService.js) · [Middleware JWT](ecomAPI/src/middlewares/jwtVerify.js)

### 1.4.4. Sơ đồ triển khai

```mermaid
flowchart TD
    U(["Trình duyệt trên máy người dùng"])
    subgraph DC["Docker Compose trên máy cục bộ"]
        F["frontend · React · cổng 3000"]
        A["backend · Express · cổng 8080"]
        D[("mysql · cổng nội bộ 3306")]
        V[("Volume mysql_data")]
        Init["ecom.sql"]
    end
    U -->|Mở giao diện cổng 3000| F
    U -->|Gọi API cổng 8080| A
    A -->|Kết nối mysql qua mạng Docker| D
    Init -->|Nạp dữ liệu lần đầu| D
    D -->|Lưu dữ liệu lâu dài| V
```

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

```mermaid
flowchart TD
    A["Kiểm thử thủ công và khám phá · 10%"]
    B["Kiểm thử đầu cuối · 20%"]
    C["Kiểm thử tích hợp · 30%"]
    D["Kiểm thử đơn vị · 40%"]
    A ~~~ B
    B ~~~ C
    C ~~~ D
```

## 3. Thiết kế kiểm thử

### 3.1. Quy trình thiết kế kiểm thử theo V-Model

```mermaid
flowchart TD
    A["Phân tích yêu cầu"] -->|Đặc tả nghiệp vụ| B["Thiết kế hệ thống"]
    B -->|Đặc tả thành phần| C["Thiết kế kiến trúc"]
    C -->|Đặc tả module| D["Thiết kế module"]
    D -->|Triển khai| I["Viết mã"]
    I -->|Thực thi kiểm thử| T1["Kiểm thử đơn vị"]
    T1 -->|Ghép thành phần| T2["Kiểm thử tích hợp"]
    T2 -->|Kiểm tra luồng hoàn chỉnh| T3["Kiểm thử hệ thống"]
    T3 -->|Đối chiếu tiêu chí nghiệp vụ| T4["Kiểm thử chấp nhận"]
    D -.->|Đối chiếu module| T1
    C -.->|Đối chiếu kiến trúc| T2
    B -.->|Đối chiếu thiết kế hệ thống| T3
    A -.->|Đối chiếu yêu cầu| T4
```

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

```mermaid
flowchart TD
    A(["Bắt đầu"]) -->|Nhận danh sách hàng| B{"Danh sách rỗng?"}
    B -->|Có| C["Trả lỗi đầu vào"]
    B -->|Không| D["Tính tổng trước giảm"]
    D -->|Kiểm tra voucher| E{"Có voucher?"}
    E -->|Không| F["Mức giảm bằng 0"]
    E -->|Có, giảm phần trăm| G["Tính theo tỷ lệ và giới hạn"]
    E -->|Có, giảm số tiền| H["Giới hạn mức giảm theo tổng đơn"]
    F -->|Có mức giảm| J["Tính và trả tổng cuối"]
    G -->|Có mức giảm| J
    H -->|Có mức giảm| J
```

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

```mermaid
flowchart TD
    A["Cài dependency"] -->|Cài thành công| B["Chạy unit test"]
    B -->|Unit test đạt| C["Chờ frontend trả HTTP"]
    C -->|Frontend sẵn sàng| D["Cypress chạy bằng Electron"]
    D -->|Smoke test đạt| E["Build production"]
    E -->|Build thành công| F["Lưu artifact và coverage"]
```

```mermaid
flowchart TD
    A["Chuẩn bị MySQL và nạp ecom.sql"] -->|Cơ sở dữ liệu sẵn sàng| B["Chạy Jest unit và integration"]
    B -->|Hoàn tất các nhóm test| C["Chạy kiểm thử MySQL thực"]
    C -->|Tổng hợp kết quả| D["Lưu log và coverage"]
```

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

```mermaid
pie showData
    title Kết quả Jest backend trong báo cáo
    "Đạt" : 109
    "Chưa chạy" : 7
```

Lần chạy trên `main` sau khi merge PR #10 đã hoàn tất thành công. Frontend ghi nhận **13 unit test**, **5 Cypress test** và build production thành công. [Frontend CI](https://github.com/TranNam283/fashion-store-ecommerce/actions/runs/46222772874) · [Backend CI](https://github.com/TranNam283/fashion-store-ecommerce/actions/runs/46222772943)

### 4.2. Báo cáo lỗi

### 4.2.1. Phân loại lỗi theo mức độ nghiêm trọng

| Mã | Mức độ | Lỗi ghi nhận trong báo cáo | Hướng xử lý |
| --- | --- | --- | --- |
| D-01 | High | Tên bảng MySQL dùng kiểu chữ khác nhau giữa dữ liệu mẫu và Sequelize trên Linux. | Đồng bộ cách tham chiếu tên bảng và cấu hình MySQL cho môi trường kiểm thử. |
| D-02 | Medium | Smoke test Cypress phát sinh lỗi mạng khi một số API nền chưa được giả lập. | Bổ sung intercept cho các API nền mà luồng smoke gọi tới. |

### 4.2.2. Thống kê lỗi

Báo cáo ghi nhận hai lỗi đã xử lý trong phạm vi đồ án, gồm một lỗi High và một lỗi Medium. Biểu đồ dưới đây phản ánh kỳ báo cáo.

```mermaid
xychart-beta
    title "Số lỗi theo mức độ nghiêm trọng"
    x-axis ["Nghiêm trọng", "Cao", "Trung bình", "Thấp"]
    y-axis "Số lỗi" 0 --> 2
    bar [0, 1, 1, 0]
```

Khi phát hiện lỗi mới, nhóm ghi lại bước tái hiện và bằng chứng, phân loại mức độ, sửa nguyên nhân, rồi chạy lại test liên quan và test hồi quy. Xem [tài liệu vấn đáp và cách chạy kiểm thử](docs/VAN_DAP_PREP.md).
