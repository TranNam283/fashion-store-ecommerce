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
%%{init: {"theme":"base","fontFamily":"Arial, sans-serif","themeCSS":"svg{background:#ffffff;}","themeVariables":{"background":"#ffffff","primaryColor":"#ffffff","primaryTextColor":"#172438","primaryBorderColor":"#526278","secondaryColor":"#eaf1fa","tertiaryColor":"#f4f6f9","lineColor":"#536174","textColor":"#172438","clusterBkg":"#f6f8fb","clusterBorder":"#929db0","edgeLabelBackground":"#ffffff","pie1":"#eaa218","pie2":"#a5a8ae","pieOuterStrokeWidth":"0px","pieOpacity":"1","xyChart":{"plotColorPalette":"#747ce8","backgroundColor":"#ffffff","titleColor":"#172438","xAxisLabelColor":"#172438","yAxisLabelColor":"#172438"}},"flowchart":{"curve":"linear","nodeSpacing":31,"rankSpacing":32,"htmlLabels":false}}}%%
flowchart TD
    S(( )) --> A["Mở trang sản phẩm"]
    A -->|Chọn mẫu và số lượng| B["Gửi yêu cầu cập nhật giỏ"]
    B --> D{"Đủ tồn kho?"}
    D -->|Có| E["Thêm mục hoặc lưu số lượng"]
    D -->|Không| F["Báo số lượng còn lại"]
    E --> G["Hiển thị giỏ hàng và tổng tiền"]
    F -->|Chọn lại số lượng| B
    G --> X(( ))
    class S,X terminal
    classDef terminal fill:#344358,stroke:#344358
```

**Quy trình đặt hàng và thanh toán.** Khách hàng xác nhận giỏ và thông tin giao hàng, sau đó chọn COD hoặc cổng thanh toán trực tuyến. Hệ thống ghi nhận đơn hàng và kết quả xử lý.

```mermaid
%%{init: {"theme":"base","fontFamily":"Arial, sans-serif","themeCSS":"svg{background:#ffffff;}","themeVariables":{"background":"#ffffff","primaryColor":"#ffffff","primaryTextColor":"#172438","primaryBorderColor":"#526278","secondaryColor":"#eaf1fa","tertiaryColor":"#f4f6f9","lineColor":"#536174","textColor":"#172438","clusterBkg":"#f6f8fb","clusterBorder":"#929db0","edgeLabelBackground":"#ffffff","pie1":"#eaa218","pie2":"#a5a8ae","pieOuterStrokeWidth":"0px","pieOpacity":"1","xyChart":{"plotColorPalette":"#747ce8","backgroundColor":"#ffffff","titleColor":"#172438","xAxisLabelColor":"#172438","yAxisLabelColor":"#172438"}},"flowchart":{"curve":"linear","nodeSpacing":31,"rankSpacing":32,"htmlLabels":false}}}%%
flowchart TD
    subgraph store["Khách hàng và cửa hàng"]
        direction TB
        S(( )) --> A["Kiểm tra giỏ và chọn địa chỉ"]
        A --> B{"Phương thức thanh toán?"}
        B -->|Khi nhận hàng| C["Gửi yêu cầu tạo đơn"]
        E{"Kết quả được xác nhận?"}
        E -->|Có| C
        E -->|Không| F["Dừng tạo đơn"]
        C --> G["Hiển thị đơn mua"]
        G --> X(( ))
    end
    subgraph gateway["Cổng thanh toán"]
        I["Xử lý giao dịch"]
    end
    B -->|Trực tuyến| I
    I -->|Trả về trang kết quả| E
    class S,X terminal
    classDef terminal fill:#344358,stroke:#344358
```

**Quy trình quản trị hệ thống.** Người dùng đăng nhập để truy cập các chức năng quản trị tương ứng với vai trò.

```mermaid
%%{init: {"theme":"base","fontFamily":"Arial, sans-serif","themeCSS":"svg{background:#ffffff;}","themeVariables":{"background":"#ffffff","primaryColor":"#ffffff","primaryTextColor":"#172438","primaryBorderColor":"#526278","secondaryColor":"#eaf1fa","tertiaryColor":"#f4f6f9","lineColor":"#536174","textColor":"#172438","clusterBkg":"#f6f8fb","clusterBorder":"#929db0","edgeLabelBackground":"#ffffff","pie1":"#eaa218","pie2":"#a5a8ae","pieOuterStrokeWidth":"0px","pieOpacity":"1","xyChart":{"plotColorPalette":"#747ce8","backgroundColor":"#ffffff","titleColor":"#172438","xAxisLabelColor":"#172438","yAxisLabelColor":"#172438"}},"flowchart":{"curve":"linear","nodeSpacing":31,"rankSpacing":32,"htmlLabels":false}}}%%
flowchart TD
    S(( )) --> A["Đăng nhập"]
    A --> B{"Tài khoản hợp lệ?"}
    B -->|Không| H["Hiển thị lỗi"]
    B -->|Có| C{"Có vai trò quản trị?"}
    C -->|Không| D["Về trang cửa hàng"]
    C -->|Có| E["Mở khu vực quản trị"]
    E --> F{"Chọn nghiệp vụ"}
    F -->|Sản phẩm| P["Cập nhật hàng hóa"]
    F -->|Đơn hàng| Q["Xử lý đơn mua"]
    F -->|Nhập hàng| R["Quản lý phiếu nhập"]
    P --> X(( ))
    Q --> X
    R --> X
    class S,X terminal
    classDef terminal fill:#344358,stroke:#344358
```

### 1.3.3. Use case

**Sơ đồ tổng quan**

![Use case tổng quan](docs/images/use-case-tong-quan.svg)

**UC1 · Kiểm soát truy cập**

![Kiểm soát truy cập](docs/images/use-case-truy-cap.svg)

**UC2 · Quản lý sản phẩm**

![Quản lý sản phẩm](docs/images/use-case-san-pham.svg)

**UC3 · Quản lý giỏ hàng**

![Quản lý giỏ hàng](docs/images/use-case-gio-hang.svg)

**UC4 · Quản lý đơn hàng**

![Quản lý đơn hàng](docs/images/use-case-don-hang.svg)

**UC5 · Quản lý thanh toán**

![Quản lý thanh toán](docs/images/use-case-thanh-toan.svg)

**UC6 · Đánh giá**

![Đánh giá và bình luận](docs/images/use-case-danh-gia.svg)

**UC7 · Quản lý bài đăng**

![Quản lý bài đăng](docs/images/use-case-bai-dang.svg)

### 1.3.4. Domain driven design

Mô hình miền biểu diễn các quan hệ từ sản phẩm và biến thể đến giỏ hàng, chi tiết đơn hàng và thanh toán. Miền hỗ trợ gồm người dùng, voucher, đánh giá, bài viết và nhập hàng.

```mermaid
%%{init: {"theme":"base","fontFamily":"Arial, sans-serif","themeCSS":"svg{background:#ffffff;}","themeVariables":{"background":"#ffffff","primaryColor":"#ffffff","primaryTextColor":"#172438","primaryBorderColor":"#526278","secondaryColor":"#eaf1fa","tertiaryColor":"#f4f6f9","lineColor":"#536174","textColor":"#172438","clusterBkg":"#f6f8fb","clusterBorder":"#929db0","edgeLabelBackground":"#ffffff","pie1":"#eaa218","pie2":"#a5a8ae","pieOuterStrokeWidth":"0px","pieOpacity":"1","xyChart":{"plotColorPalette":"#747ce8","backgroundColor":"#ffffff","titleColor":"#172438","xAxisLabelColor":"#172438","yAxisLabelColor":"#172438"}},"flowchart":{"curve":"linear","nodeSpacing":31,"rankSpacing":32,"htmlLabels":false}}}%%
flowchart TD
    subgraph U["Tài khoản và truy cập"]
        A["Người dùng"]
        B["Địa chỉ nhận hàng"]
        A -->|Lưu| B
    end
    subgraph P["Danh mục và kho"]
        C["Sản phẩm theo mẫu và kích cỡ"]
        D["Phiếu nhập"]
        D -->|Ghi nhận hàng nhập| C
    end
    subgraph M["Giỏ hàng và đặt hàng"]
        E["Giỏ hàng"]
        F["Đơn hàng"]
        E -->|Chuyển mục đã chọn| F
    end
    subgraph O["Thanh toán và giao hàng"]
        G["Voucher"]
        H["Giao dịch"]
        I["Vận đơn"]
    end
    C -->|Được chọn trong| E
    B -->|Dùng khi đặt| F
    G -->|Giảm giá cho| F
    F -->|Ghi nhận| H
    F -->|Theo dõi| I
    style U fill:#e8f2fb,stroke:#8daac2
    style P fill:#eaf4e9,stroke:#8eaa91
    style M fill:#fcf3d7,stroke:#b7a068
    style O fill:#f7e8ee,stroke:#ba93a5
```

### 1.3.5. Data model

**Mô hình thực thể kết hợp mức khái niệm**

```mermaid
%%{init: {"theme":"base","fontFamily":"Arial, sans-serif","themeCSS":"svg{background:#ffffff;}","themeVariables":{"background":"#ffffff","primaryColor":"#ffffff","primaryTextColor":"#172438","primaryBorderColor":"#526278","secondaryColor":"#eaf1fa","tertiaryColor":"#f4f6f9","lineColor":"#536174","textColor":"#172438","clusterBkg":"#f6f8fb","clusterBorder":"#929db0","edgeLabelBackground":"#ffffff","pie1":"#eaa218","pie2":"#a5a8ae","pieOuterStrokeWidth":"0px","pieOpacity":"1","xyChart":{"plotColorPalette":"#747ce8","backgroundColor":"#ffffff","titleColor":"#172438","xAxisLabelColor":"#172438","yAxisLabelColor":"#172438"}},"flowchart":{"curve":"linear","nodeSpacing":31,"rankSpacing":32,"htmlLabels":false}}}%%
flowchart TD
    U["Người dùng"] ---|1| R1{"Lưu"}
    R1 ---|N| A["Địa chỉ"]
    A ---|1| R2{"Dùng cho"}
    R2 ---|N| O["Đơn hàng"]
    O ---|1| R3{"Gồm"}
    R3 ---|N| I["Chi tiết đơn"]
    P["Sản phẩm"] ---|1| R4{"Có"}
    R4 ---|N| Z["Biến thể theo kích cỡ"]
    Z ---|1| R5{"Được đặt mua trong"}
    R5 ---|N| I
    V["Voucher"] ---|0 hoặc 1| R6{"Giảm giá cho"}
    R6 ---|N| O
```

**Mô hình thực thể kết hợp mức logic**

```mermaid
%%{init: {"theme":"base","fontFamily":"Arial, sans-serif","themeCSS":"svg{background:#ffffff;}","themeVariables":{"background":"#ffffff","primaryColor":"#ffffff","primaryTextColor":"#172438","primaryBorderColor":"#526278","secondaryColor":"#eaf1fa","tertiaryColor":"#f4f6f9","lineColor":"#536174","textColor":"#172438","clusterBkg":"#f6f8fb","clusterBorder":"#929db0","edgeLabelBackground":"#ffffff","pie1":"#eaa218","pie2":"#a5a8ae","pieOuterStrokeWidth":"0px","pieOpacity":"1","xyChart":{"plotColorPalette":"#747ce8","backgroundColor":"#ffffff","titleColor":"#172438","xAxisLabelColor":"#172438","yAxisLabelColor":"#172438"}},"flowchart":{"curve":"linear","nodeSpacing":31,"rankSpacing":32,"htmlLabels":false}}}%%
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
%%{init: {"theme":"base","fontFamily":"Arial, sans-serif","themeCSS":"svg{background:#ffffff;}","themeVariables":{"background":"#ffffff","primaryColor":"#ffffff","primaryTextColor":"#172438","primaryBorderColor":"#526278","secondaryColor":"#eaf1fa","tertiaryColor":"#f4f6f9","lineColor":"#536174","textColor":"#172438","clusterBkg":"#f6f8fb","clusterBorder":"#929db0","edgeLabelBackground":"#ffffff","pie1":"#eaa218","pie2":"#a5a8ae","pieOuterStrokeWidth":"0px","pieOpacity":"1","xyChart":{"plotColorPalette":"#747ce8","backgroundColor":"#ffffff","titleColor":"#172438","xAxisLabelColor":"#172438","yAxisLabelColor":"#172438"}},"flowchart":{"curve":"linear","nodeSpacing":31,"rankSpacing":32,"htmlLabels":false}}}%%
flowchart TD
    U(["Người dùng"]) -->|Truy cập| F["Giao diện React"]
    F -->|Gửi yêu cầu HTTP| R
    subgraph A["Máy chủ Express"]
        direction LR
        R["Router và middleware"]
        C["Controller"]
        S["Service"]
        R -->|Chuyển yêu cầu| C
        C -->|Gọi nghiệp vụ| S
    end
    S -->|Đọc ghi qua Sequelize| D[("MySQL")]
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
%%{init: {"theme":"base","fontFamily":"Arial, sans-serif","themeCSS":"svg{background:#ffffff;}","themeVariables":{"background":"#ffffff","primaryColor":"#ffffff","primaryTextColor":"#172438","primaryBorderColor":"#526278","secondaryColor":"#eaf1fa","tertiaryColor":"#f4f6f9","lineColor":"#536174","textColor":"#172438","clusterBkg":"#f6f8fb","clusterBorder":"#929db0","edgeLabelBackground":"#ffffff","pie1":"#eaa218","pie2":"#a5a8ae","pieOuterStrokeWidth":"0px","pieOpacity":"1","xyChart":{"plotColorPalette":"#747ce8","backgroundColor":"#ffffff","titleColor":"#172438","xAxisLabelColor":"#172438","yAxisLabelColor":"#172438"}},"flowchart":{"curve":"linear","nodeSpacing":31,"rankSpacing":32,"htmlLabels":false}}}%%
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
%%{init: {"theme":"base","fontFamily":"Arial, sans-serif","themeCSS":"svg{background:#ffffff;}","themeVariables":{"background":"#ffffff","primaryColor":"#ffffff","primaryTextColor":"#172438","primaryBorderColor":"#526278","secondaryColor":"#eaf1fa","tertiaryColor":"#f4f6f9","lineColor":"#536174","textColor":"#172438","clusterBkg":"#f6f8fb","clusterBorder":"#929db0","edgeLabelBackground":"#ffffff","pie1":"#eaa218","pie2":"#a5a8ae","pieOuterStrokeWidth":"0px","pieOpacity":"1","xyChart":{"plotColorPalette":"#747ce8","backgroundColor":"#ffffff","titleColor":"#172438","xAxisLabelColor":"#172438","yAxisLabelColor":"#172438"}},"flowchart":{"curve":"linear","nodeSpacing":31,"rankSpacing":32,"htmlLabels":false}}}%%
flowchart TD
    U(["Người dùng"]) -->|Sử dụng trình duyệt| F
    subgraph STORE["Hệ thống Fashion Store"]
        F["Ứng dụng web React"]
        B["API Node.js và Express"]
        D[("Cơ sở dữ liệu MySQL")]
        F -->|Gọi REST API| B
        F <-->|Trao đổi tin nhắn qua Socket.IO| B
        B -->|Truy vấn bằng Sequelize| D
    end
    B <-->|Trao đổi thông tin giao dịch| P["PayPal và VNPAY"]
    F -->|Lấy thông tin giao hàng| G["GHN"]
    G -->|Gửi webhook| B
```

**C3 · Component**

```mermaid
%%{init: {"theme":"base","fontFamily":"Arial, sans-serif","themeCSS":"svg{background:#ffffff;}","themeVariables":{"background":"#ffffff","primaryColor":"#ffffff","primaryTextColor":"#172438","primaryBorderColor":"#526278","secondaryColor":"#eaf1fa","tertiaryColor":"#f4f6f9","lineColor":"#536174","textColor":"#172438","clusterBkg":"#f6f8fb","clusterBorder":"#929db0","edgeLabelBackground":"#ffffff","pie1":"#eaa218","pie2":"#a5a8ae","pieOuterStrokeWidth":"0px","pieOpacity":"1","xyChart":{"plotColorPalette":"#747ce8","backgroundColor":"#ffffff","titleColor":"#172438","xAxisLabelColor":"#172438","yAxisLabelColor":"#172438"}},"flowchart":{"curve":"linear","nodeSpacing":31,"rankSpacing":32,"htmlLabels":false}}}%%
flowchart TD
    subgraph FRONTEND["Ứng dụng web React"]
        P["Trang khách hàng và trang quản trị"]
        A["Module gọi API"]
        P -->|Yêu cầu dữ liệu| A
    end
    subgraph BACKEND["API Express"]
        R["Router"]
        M["Middleware JWT"]
        C["Controller"]
        S["Service"]
        O["Model Sequelize"]
        R -->|Tuyến cần token| M
        M -->|Cho phép truy cập| C
        R -->|Tuyến công khai| C
        C -->|Gọi nghiệp vụ| S
        S -->|Dùng model| O
    end
    A -->|Gửi HTTP| R
    O -->|Đọc và ghi| D[("MySQL")]
```

**C4 · Code**

![Sơ đồ mức mã nguồn cho luồng đặt hàng](docs/images/c4-code.svg)

**Luồng giao tiếp giữa các thành phần**

```mermaid
%%{init: {"theme":"base","fontFamily":"Arial, sans-serif","themeCSS":"svg{background:#ffffff;}","themeVariables":{"background":"#ffffff","primaryColor":"#ffffff","primaryTextColor":"#172438","primaryBorderColor":"#526278","secondaryColor":"#eaf1fa","tertiaryColor":"#f4f6f9","lineColor":"#536174","textColor":"#172438","clusterBkg":"#f6f8fb","clusterBorder":"#929db0","edgeLabelBackground":"#ffffff","pie1":"#eaa218","pie2":"#a5a8ae","pieOuterStrokeWidth":"0px","pieOpacity":"1","xyChart":{"plotColorPalette":"#747ce8","backgroundColor":"#ffffff","titleColor":"#172438","xAxisLabelColor":"#172438","yAxisLabelColor":"#172438"}},"flowchart":{"curve":"linear","nodeSpacing":31,"rankSpacing":32,"htmlLabels":false}}}%%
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

Mũi tên liền biểu thị yêu cầu hoặc thao tác. Mũi tên nét đứt biểu thị dữ liệu hoặc kết quả trả về. Màu tím nhạt chỉ người thao tác, xanh lam chỉ giao diện, xanh lục chỉ máy chủ và dữ liệu, vàng chỉ cổng thanh toán.

#### Quản lý sản phẩm

```mermaid
%%{init: {"theme":"base","fontFamily":"Arial, sans-serif","themeCSS":"svg{background:#ffffff;}","themeVariables":{"background":"#ffffff","primaryColor":"#ffffff","primaryTextColor":"#172438","primaryBorderColor":"#526278","secondaryColor":"#eaf1fa","tertiaryColor":"#f4f6f9","lineColor":"#536174","textColor":"#172438","clusterBkg":"#f6f8fb","clusterBorder":"#929db0","edgeLabelBackground":"#ffffff","pie1":"#eaa218","pie2":"#a5a8ae","pieOuterStrokeWidth":"0px","pieOpacity":"1","xyChart":{"plotColorPalette":"#747ce8","backgroundColor":"#ffffff","titleColor":"#172438","xAxisLabelColor":"#172438","yAxisLabelColor":"#172438"},"actorBkg":"#edf5fe","actorBorder":"#5d8eb7","actorTextColor":"#173552","actorLineColor":"#95aabd","signalColor":"#345675","signalTextColor":"#173552","labelBoxBkgColor":"#ffedc5","labelBoxBorderColor":"#c49d55","labelTextColor":"#523a16","loopTextColor":"#294b6b","activationBkgColor":"#e5f4e9","activationBorderColor":"#7f9d86","sequenceNumberColor":"#ffffff"},"flowchart":{"curve":"linear","nodeSpacing":31,"rankSpacing":32,"htmlLabels":false},"sequence":{"width":126,"height":32,"actorMargin":33,"messageMargin":21,"boxMargin":8,"boxTextMargin":5,"diagramMarginY":9,"mirrorActors":false,"wrap":false,"actorFontSize":14,"messageFontSize":14,"noteFontSize":13}}}%%
sequenceDiagram
    box rgb(243,236,252) Người thao tác
        participant K as Người dùng
    end
    box rgb(232,243,255) Giao diện
        participant F as React
    end
    box rgb(232,249,239) Máy chủ
        participant A as API sản phẩm
        participant D as MySQL
    end
    K->>F: Lọc hoặc tìm sản phẩm
    F->>A: Gửi bộ lọc và trang
    A->>D: Đọc danh mục
    D-->>A: Trả sản phẩm phù hợp
    A-->>F: Trả danh sách và số lượng
    K->>F: Mở chi tiết sản phẩm
    F->>A: Gửi mã sản phẩm
    A->>D: Đọc mẫu, cỡ và ảnh
    A-->>F: Trả chi tiết sản phẩm
    opt Nhân viên hoặc quản trị viên
        K->>F: Lưu thay đổi sản phẩm
        F->>A: Gửi thay đổi kèm JWT
        A->>D: Lưu sau khi kiểm tra quyền
        A-->>F: Trả kết quả cập nhật
    end
```

[Mã route sản phẩm](ecomAPI/src/route/productRoutes.js) · [Dịch vụ sản phẩm](ecomAPI/src/services/productService.js)

#### Quản lý giỏ hàng

```mermaid
%%{init: {"theme":"base","fontFamily":"Arial, sans-serif","themeCSS":"svg{background:#ffffff;}","themeVariables":{"background":"#ffffff","primaryColor":"#ffffff","primaryTextColor":"#172438","primaryBorderColor":"#526278","secondaryColor":"#eaf1fa","tertiaryColor":"#f4f6f9","lineColor":"#536174","textColor":"#172438","clusterBkg":"#f6f8fb","clusterBorder":"#929db0","edgeLabelBackground":"#ffffff","pie1":"#eaa218","pie2":"#a5a8ae","pieOuterStrokeWidth":"0px","pieOpacity":"1","xyChart":{"plotColorPalette":"#747ce8","backgroundColor":"#ffffff","titleColor":"#172438","xAxisLabelColor":"#172438","yAxisLabelColor":"#172438"},"actorBkg":"#edf5fe","actorBorder":"#5d8eb7","actorTextColor":"#173552","actorLineColor":"#95aabd","signalColor":"#345675","signalTextColor":"#173552","labelBoxBkgColor":"#ffedc5","labelBoxBorderColor":"#c49d55","labelTextColor":"#523a16","loopTextColor":"#294b6b","activationBkgColor":"#e5f4e9","activationBorderColor":"#7f9d86","sequenceNumberColor":"#ffffff"},"flowchart":{"curve":"linear","nodeSpacing":31,"rankSpacing":32,"htmlLabels":false},"sequence":{"width":126,"height":32,"actorMargin":33,"messageMargin":21,"boxMargin":8,"boxTextMargin":5,"diagramMarginY":9,"mirrorActors":false,"wrap":false,"actorFontSize":14,"messageFontSize":14,"noteFontSize":13}}}%%
sequenceDiagram
    box rgb(243,236,252) Người thao tác
        participant K as Khách hàng
    end
    box rgb(232,243,255) Giao diện
        participant F as Trang giỏ hàng
    end
    box rgb(232,249,239) Máy chủ
        participant A as API giỏ hàng
        participant D as MySQL
    end
    K->>F: Chọn mẫu và số lượng
    F->>A: Thêm hoặc sửa mục kèm JWT
    A->>D: Đọc mục và dữ liệu tồn
    D-->>A: Trả dữ liệu tính tồn
    alt Vượt tồn kho
        A-->>F: Báo số lượng còn lại
    else Đủ tồn kho
        A->>D: Lưu mục giỏ
        A-->>F: Xác nhận cập nhật
        F->>A: Tải lại giỏ hàng
        A->>D: Đọc mục và chi tiết
        A-->>F: Trả giỏ đã cập nhật
        F-->>K: Hiện mục và tổng tiền
    end
```

[Mã gọi API giỏ hàng](eCommerce_Reactjs/src/action/ShopCartAction.js) · [Dịch vụ giỏ hàng](ecomAPI/src/services/shopCartService.js)

#### Quản lý thanh toán qua VNPAY

```mermaid
%%{init: {"theme":"base","fontFamily":"Arial, sans-serif","themeCSS":"svg{background:#ffffff;}","themeVariables":{"background":"#ffffff","primaryColor":"#ffffff","primaryTextColor":"#172438","primaryBorderColor":"#526278","secondaryColor":"#eaf1fa","tertiaryColor":"#f4f6f9","lineColor":"#536174","textColor":"#172438","clusterBkg":"#f6f8fb","clusterBorder":"#929db0","edgeLabelBackground":"#ffffff","pie1":"#eaa218","pie2":"#a5a8ae","pieOuterStrokeWidth":"0px","pieOpacity":"1","xyChart":{"plotColorPalette":"#747ce8","backgroundColor":"#ffffff","titleColor":"#172438","xAxisLabelColor":"#172438","yAxisLabelColor":"#172438"},"actorBkg":"#edf5fe","actorBorder":"#5d8eb7","actorTextColor":"#173552","actorLineColor":"#95aabd","signalColor":"#345675","signalTextColor":"#173552","labelBoxBkgColor":"#ffedc5","labelBoxBorderColor":"#c49d55","labelTextColor":"#523a16","loopTextColor":"#294b6b","activationBkgColor":"#e5f4e9","activationBorderColor":"#7f9d86","sequenceNumberColor":"#ffffff"},"flowchart":{"curve":"linear","nodeSpacing":31,"rankSpacing":32,"htmlLabels":false},"sequence":{"width":126,"height":32,"actorMargin":33,"messageMargin":21,"boxMargin":8,"boxTextMargin":5,"diagramMarginY":9,"mirrorActors":false,"wrap":false,"actorFontSize":14,"messageFontSize":14,"noteFontSize":13}}}%%
sequenceDiagram
    box rgb(243,236,252) Người thao tác
        participant K as Khách hàng
    end
    box rgb(232,243,255) Giao diện
        participant F as Trang thanh toán
    end
    box rgb(232,249,239) Máy chủ
        participant A as API đơn hàng
        participant D as MySQL
    end
    box rgb(255,244,219) Cổng thanh toán
        participant V as VNPAY
    end
    K->>F: Chọn VNPAY
    F->>A: Xin liên kết thanh toán
    A-->>F: Trả liên kết đã ký
    F->>F: Lưu tạm dữ liệu đặt hàng
    F->>V: Chuyển sang VNPAY
    K->>V: Xác nhận thanh toán
    V-->>F: Chuyển về trang kết quả
    F->>A: Gửi tham số xác minh
    A-->>F: Trả kết quả kiểm tra chữ ký
    alt Chữ ký hợp lệ, còn dữ liệu đặt hàng
        F->>A: Yêu cầu ghi nhận đơn
        A->>D: Lưu đơn và dữ liệu giao dịch
        A-->>F: Trả kết quả tạo đơn
    else Xác minh không đạt
        F->>F: Dừng bước tạo đơn
    end
```

[Mã trang thanh toán](eCommerce_Reactjs/src/container/Order/VnpayPaymentPage.js) · [Mã trang kết quả](eCommerce_Reactjs/src/container/Order/VnpayPaymentSuccess.js) · [Dịch vụ đơn hàng](ecomAPI/src/services/orderService.js)

#### Quản lý đơn hàng

```mermaid
%%{init: {"theme":"base","fontFamily":"Arial, sans-serif","themeCSS":"svg{background:#ffffff;}","themeVariables":{"background":"#ffffff","primaryColor":"#ffffff","primaryTextColor":"#172438","primaryBorderColor":"#526278","secondaryColor":"#eaf1fa","tertiaryColor":"#f4f6f9","lineColor":"#536174","textColor":"#172438","clusterBkg":"#f6f8fb","clusterBorder":"#929db0","edgeLabelBackground":"#ffffff","pie1":"#eaa218","pie2":"#a5a8ae","pieOuterStrokeWidth":"0px","pieOpacity":"1","xyChart":{"plotColorPalette":"#747ce8","backgroundColor":"#ffffff","titleColor":"#172438","xAxisLabelColor":"#172438","yAxisLabelColor":"#172438"},"actorBkg":"#edf5fe","actorBorder":"#5d8eb7","actorTextColor":"#173552","actorLineColor":"#95aabd","signalColor":"#345675","signalTextColor":"#173552","labelBoxBkgColor":"#ffedc5","labelBoxBorderColor":"#c49d55","labelTextColor":"#523a16","loopTextColor":"#294b6b","activationBkgColor":"#e5f4e9","activationBorderColor":"#7f9d86","sequenceNumberColor":"#ffffff"},"flowchart":{"curve":"linear","nodeSpacing":31,"rankSpacing":32,"htmlLabels":false},"sequence":{"width":126,"height":32,"actorMargin":33,"messageMargin":21,"boxMargin":8,"boxTextMargin":5,"diagramMarginY":9,"mirrorActors":false,"wrap":false,"actorFontSize":14,"messageFontSize":14,"noteFontSize":13}}}%%
sequenceDiagram
    box rgb(243,236,252) Người thao tác
        participant K as Khách hàng
    end
    box rgb(232,243,255) Giao diện
        participant F as Trang đặt hàng
    end
    box rgb(232,249,239) Máy chủ
        participant A as API đơn hàng
        participant D as MySQL
    end
    K->>F: Xác nhận đơn COD
    F->>A: Gửi địa chỉ, phí giao và giỏ
    A->>A: Xác thực JWT
    A->>D: Lưu đơn S3 và chi tiết
    A->>D: Dọn giỏ và ghi lượt voucher
    A-->>F: Xác nhận đã tạo đơn
    F-->>K: Mở trang đơn mua
    K->>F: Xem lịch sử đơn
    F->>A: Xin danh sách đơn
    A->>D: Đọc đơn của người mua
    A-->>F: Trả các đơn và trạng thái
```

[Mã trang đặt hàng](eCommerce_Reactjs/src/container/Order/OrderHomePage.js) · [Mã route đơn hàng](ecomAPI/src/route/orderRoutes.js)

#### Quản lý sổ địa chỉ

```mermaid
%%{init: {"theme":"base","fontFamily":"Arial, sans-serif","themeCSS":"svg{background:#ffffff;}","themeVariables":{"background":"#ffffff","primaryColor":"#ffffff","primaryTextColor":"#172438","primaryBorderColor":"#526278","secondaryColor":"#eaf1fa","tertiaryColor":"#f4f6f9","lineColor":"#536174","textColor":"#172438","clusterBkg":"#f6f8fb","clusterBorder":"#929db0","edgeLabelBackground":"#ffffff","pie1":"#eaa218","pie2":"#a5a8ae","pieOuterStrokeWidth":"0px","pieOpacity":"1","xyChart":{"plotColorPalette":"#747ce8","backgroundColor":"#ffffff","titleColor":"#172438","xAxisLabelColor":"#172438","yAxisLabelColor":"#172438"},"actorBkg":"#edf5fe","actorBorder":"#5d8eb7","actorTextColor":"#173552","actorLineColor":"#95aabd","signalColor":"#345675","signalTextColor":"#173552","labelBoxBkgColor":"#ffedc5","labelBoxBorderColor":"#c49d55","labelTextColor":"#523a16","loopTextColor":"#294b6b","activationBkgColor":"#e5f4e9","activationBorderColor":"#7f9d86","sequenceNumberColor":"#ffffff"},"flowchart":{"curve":"linear","nodeSpacing":31,"rankSpacing":32,"htmlLabels":false},"sequence":{"width":126,"height":32,"actorMargin":33,"messageMargin":21,"boxMargin":8,"boxTextMargin":5,"diagramMarginY":9,"mirrorActors":false,"wrap":false,"actorFontSize":14,"messageFontSize":14,"noteFontSize":13}}}%%
sequenceDiagram
    box rgb(243,236,252) Người thao tác
        participant K as Khách hàng
    end
    box rgb(232,243,255) Giao diện
        participant F as Sổ địa chỉ
    end
    box rgb(232,249,239) Máy chủ
        participant A as API địa chỉ
        participant D as MySQL
    end
    K->>F: Mở sổ địa chỉ
    F->>A: Xin danh sách kèm JWT
    A->>D: Đọc địa chỉ theo người dùng
    A-->>F: Trả danh sách đã lưu
    K->>F: Thêm, sửa hoặc xóa
    F->>A: Gửi thao tác đã chọn
    A->>A: Xác thực người dùng
    A->>D: Ghi thay đổi địa chỉ
    A-->>F: Trả kết quả thao tác
    F-->>K: Cập nhật danh sách
```

[Mã giao diện sổ địa chỉ](eCommerce_Reactjs/src/container/User/AddressUser.js) · [Dịch vụ địa chỉ](ecomAPI/src/services/addressUserService.js)

#### Kiểm soát truy cập

```mermaid
%%{init: {"theme":"base","fontFamily":"Arial, sans-serif","themeCSS":"svg{background:#ffffff;}","themeVariables":{"background":"#ffffff","primaryColor":"#ffffff","primaryTextColor":"#172438","primaryBorderColor":"#526278","secondaryColor":"#eaf1fa","tertiaryColor":"#f4f6f9","lineColor":"#536174","textColor":"#172438","clusterBkg":"#f6f8fb","clusterBorder":"#929db0","edgeLabelBackground":"#ffffff","pie1":"#eaa218","pie2":"#a5a8ae","pieOuterStrokeWidth":"0px","pieOpacity":"1","xyChart":{"plotColorPalette":"#747ce8","backgroundColor":"#ffffff","titleColor":"#172438","xAxisLabelColor":"#172438","yAxisLabelColor":"#172438"},"actorBkg":"#edf5fe","actorBorder":"#5d8eb7","actorTextColor":"#173552","actorLineColor":"#95aabd","signalColor":"#345675","signalTextColor":"#173552","labelBoxBkgColor":"#ffedc5","labelBoxBorderColor":"#c49d55","labelTextColor":"#523a16","loopTextColor":"#294b6b","activationBkgColor":"#e5f4e9","activationBorderColor":"#7f9d86","sequenceNumberColor":"#ffffff"},"flowchart":{"curve":"linear","nodeSpacing":31,"rankSpacing":32,"htmlLabels":false},"sequence":{"width":126,"height":32,"actorMargin":33,"messageMargin":21,"boxMargin":8,"boxTextMargin":5,"diagramMarginY":9,"mirrorActors":false,"wrap":false,"actorFontSize":14,"messageFontSize":14,"noteFontSize":13}}}%%
sequenceDiagram
    box rgb(243,236,252) Người thao tác
        participant U as Người dùng
    end
    box rgb(232,243,255) Giao diện
        participant F as Trang đăng nhập
    end
    box rgb(232,249,239) Máy chủ
        participant A as API Express
        participant D as MySQL
    end
    U->>F: Nhập email và mật khẩu
    F->>A: Gửi thông tin đăng nhập
    A->>D: Tra tài khoản hoạt động
    D-->>A: Trả thông tin tài khoản
    A->>A: So sánh mật khẩu
    alt Thông tin hợp lệ
        A-->>F: Trả hồ sơ và JWT
        F-->>U: Mở trang theo vai trò
        F->>A: Gọi API bảo vệ kèm JWT
        A-->>F: Trả dữ liệu theo quyền
    else Thông tin không hợp lệ
        A-->>F: Trả lỗi đăng nhập
        F-->>U: Hiện thông báo lỗi
    end
```

[Mã giao diện đăng nhập](eCommerce_Reactjs/src/container/Login/LoginWebPage.js) · [Dịch vụ tài khoản](ecomAPI/src/services/userService.js) · [Middleware JWT](ecomAPI/src/middlewares/jwtVerify.js)

### 1.4.4. Sơ đồ triển khai

```mermaid
%%{init: {"theme":"base","fontFamily":"Arial, sans-serif","themeCSS":"svg{background:#ffffff;}","themeVariables":{"background":"#ffffff","primaryColor":"#ffffff","primaryTextColor":"#172438","primaryBorderColor":"#526278","secondaryColor":"#eaf1fa","tertiaryColor":"#f4f6f9","lineColor":"#536174","textColor":"#172438","clusterBkg":"#f6f8fb","clusterBorder":"#929db0","edgeLabelBackground":"#ffffff","pie1":"#eaa218","pie2":"#a5a8ae","pieOuterStrokeWidth":"0px","pieOpacity":"1","xyChart":{"plotColorPalette":"#747ce8","backgroundColor":"#ffffff","titleColor":"#172438","xAxisLabelColor":"#172438","yAxisLabelColor":"#172438"}},"flowchart":{"curve":"linear","nodeSpacing":31,"rankSpacing":32,"htmlLabels":false}}}%%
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

![Kim tự tháp kiểm thử mô phỏng hình trong báo cáo](docs/images/kim-tu-thap-kiem-thu.svg)

## 3. Thiết kế kiểm thử

### 3.1. Quy trình thiết kế kiểm thử theo V-Model

![Mô hình V trình bày theo hình trong báo cáo](docs/images/v-model.svg)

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
%%{init: {"theme":"base","fontFamily":"Arial, sans-serif","themeCSS":"svg{background:#ffffff;}","themeVariables":{"background":"#ffffff","primaryColor":"#ffffff","primaryTextColor":"#172438","primaryBorderColor":"#526278","secondaryColor":"#eaf1fa","tertiaryColor":"#f4f6f9","lineColor":"#536174","textColor":"#172438","clusterBkg":"#f6f8fb","clusterBorder":"#929db0","edgeLabelBackground":"#ffffff","pie1":"#eaa218","pie2":"#a5a8ae","pieOuterStrokeWidth":"0px","pieOpacity":"1","xyChart":{"plotColorPalette":"#747ce8","backgroundColor":"#ffffff","titleColor":"#172438","xAxisLabelColor":"#172438","yAxisLabelColor":"#172438"}},"flowchart":{"curve":"linear","nodeSpacing":31,"rankSpacing":32,"htmlLabels":false}}}%%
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
%%{init: {"theme":"base","fontFamily":"Arial, sans-serif","themeCSS":"svg{background:#ffffff;}","themeVariables":{"background":"#ffffff","primaryColor":"#ffffff","primaryTextColor":"#172438","primaryBorderColor":"#526278","secondaryColor":"#eaf1fa","tertiaryColor":"#f4f6f9","lineColor":"#536174","textColor":"#172438","clusterBkg":"#f6f8fb","clusterBorder":"#929db0","edgeLabelBackground":"#ffffff","pie1":"#eaa218","pie2":"#a5a8ae","pieOuterStrokeWidth":"0px","pieOpacity":"1","xyChart":{"plotColorPalette":"#747ce8","backgroundColor":"#ffffff","titleColor":"#172438","xAxisLabelColor":"#172438","yAxisLabelColor":"#172438"}},"flowchart":{"curve":"linear","nodeSpacing":31,"rankSpacing":32,"htmlLabels":false}}}%%
flowchart TD
    A["Cài dependency"] -->|Cài thành công| B["Chạy unit test"]
    B -->|Unit test đạt| C["Chờ frontend trả HTTP"]
    C -->|Frontend sẵn sàng| D["Cypress chạy bằng Electron"]
    D -->|Smoke test đạt| E["Build production"]
    E -->|Build thành công| F["Lưu artifact và coverage"]
```

```mermaid
%%{init: {"theme":"base","fontFamily":"Arial, sans-serif","themeCSS":"svg{background:#ffffff;}","themeVariables":{"background":"#ffffff","primaryColor":"#ffffff","primaryTextColor":"#172438","primaryBorderColor":"#526278","secondaryColor":"#eaf1fa","tertiaryColor":"#f4f6f9","lineColor":"#536174","textColor":"#172438","clusterBkg":"#f6f8fb","clusterBorder":"#929db0","edgeLabelBackground":"#ffffff","pie1":"#eaa218","pie2":"#a5a8ae","pieOuterStrokeWidth":"0px","pieOpacity":"1","xyChart":{"plotColorPalette":"#747ce8","backgroundColor":"#ffffff","titleColor":"#172438","xAxisLabelColor":"#172438","yAxisLabelColor":"#172438"}},"flowchart":{"curve":"linear","nodeSpacing":31,"rankSpacing":32,"htmlLabels":false}}}%%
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
%%{init: {"theme":"base","fontFamily":"Arial, sans-serif","themeCSS":"svg{background:#ffffff;}","themeVariables":{"background":"#ffffff","primaryColor":"#ffffff","primaryTextColor":"#172438","primaryBorderColor":"#526278","secondaryColor":"#eaf1fa","tertiaryColor":"#f4f6f9","lineColor":"#536174","textColor":"#172438","clusterBkg":"#f6f8fb","clusterBorder":"#929db0","edgeLabelBackground":"#ffffff","pie1":"#eaa218","pie2":"#a5a8ae","pieOuterStrokeWidth":"0px","pieOpacity":"1","xyChart":{"plotColorPalette":"#747ce8","backgroundColor":"#ffffff","titleColor":"#172438","xAxisLabelColor":"#172438","yAxisLabelColor":"#172438"}},"flowchart":{"curve":"linear","nodeSpacing":31,"rankSpacing":32,"htmlLabels":false}}}%%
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
%%{init: {"theme":"base","fontFamily":"Arial, sans-serif","themeCSS":"svg{background:#ffffff;}","themeVariables":{"background":"#ffffff","primaryColor":"#ffffff","primaryTextColor":"#172438","primaryBorderColor":"#526278","secondaryColor":"#eaf1fa","tertiaryColor":"#f4f6f9","lineColor":"#536174","textColor":"#172438","clusterBkg":"#f6f8fb","clusterBorder":"#929db0","edgeLabelBackground":"#ffffff","pie1":"#eaa218","pie2":"#a5a8ae","pieOuterStrokeWidth":"0px","pieOpacity":"1","xyChart":{"plotColorPalette":"#747ce8","backgroundColor":"#ffffff","titleColor":"#172438","xAxisLabelColor":"#172438","yAxisLabelColor":"#172438"}},"flowchart":{"curve":"linear","nodeSpacing":31,"rankSpacing":32,"htmlLabels":false}}}%%
xychart-beta
    title "Số lỗi theo mức độ nghiêm trọng"
    x-axis ["Nghiêm trọng", "Cao", "Trung bình", "Thấp"]
    y-axis "Số lỗi" 0 --> 2
    bar [0, 1, 1, 0]
```

Khi phát hiện lỗi mới, nhóm ghi lại bước tái hiện và bằng chứng, phân loại mức độ, sửa nguyên nhân, rồi chạy lại test liên quan và test hồi quy. Xem [tài liệu vấn đáp và cách chạy kiểm thử](docs/VAN_DAP_PREP.md).
