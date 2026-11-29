# Fashion Store E-Commerce

Dự án website thương mại điện tử sử dụng React.js, Express và MySQL.

## Cấu trúc thư mục

```text
eCommerce_Reactjs/   Giao diện cửa hàng và quản trị
├── src/container/   Trang và luồng nghiệp vụ
├── src/component/   Thành phần giao diện dùng lại
├── src/services/    Các hàm gọi API
└── cypress/         Kiểm thử end-to-end
ecomAPI/             API Express
├── src/route/       Khai báo endpoint
├── src/controllers/ Xử lý yêu cầu HTTP
├── src/services/    Logic nghiệp vụ
├── src/models/      Mô hình Sequelize
├── src/migrations/  Lịch sử thay đổi schema
└── tests/           Kiểm thử unit, API và integration
docs/                Tài liệu dự án
performance/k6/      Kịch bản kiểm thử tải
ecom.sql             Schema và dữ liệu mẫu cho Docker và CI
```

## Chạy dự án với Docker

```bash
git clone https://github.com/TranNam283/fashion-store-ecommerce.git
cd fashion-store-ecommerce
docker compose up -d --build
```

### Địa chỉ truy cập

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8080
- **MySQL**: localhost:3307

Có thể xem log khi MySQL nạp `ecom.sql` lần đầu và khi backend chạy migration.

```bash
docker compose logs -f mysql backend
```

Để tạo lại dữ liệu mẫu, xóa volume MySQL. Lệnh này xóa cả dữ liệu đã nhập thêm trong MySQL cục bộ.

```bash
docker compose down -v
docker compose up -d --build
```

## Cấu hình và kiểm thử

Khi chạy ứng dụng ngoài Docker, sao chép `.env.example` thành `.env` trong từng thư mục ứng dụng và điền cấu hình cục bộ. Có thể tạo thêm `ecomAPI/.env.test` để cung cấp cấu hình riêng cho test MySQL.

Chạy lệnh sau trong `ecomAPI/` để tạo báo cáo kiểm thử và coverage dùng trong tài liệu vấn đáp.

```bash
npm test -- --runInBand --json --outputFile=jest-results.json
```

Sequelize sắp xếp migration theo tên file và lưu tên đã chạy trong `SequelizeMeta`. Khi thêm migration, dùng tên đứng sau các migration hiện có, chẳng hạn `migration-zzz-YYYYMMDDHHMMSS-mo-ta.js`.

- [Tài liệu vấn đáp dự án](docs/VAN_DAP_PREP.md)

##  Công nghệ sử dụng

- **Frontend**: React.js
- **Backend**: Node.js + Express.js
- **Database**: MySQL 8.4
- **ORM**: Sequelize
- **Containerization**: Docker + Docker Compose

##  Thành viên nhóm

[Thêm thông tin thành viên tại đây]

##  License

[Thêm thông tin license tại đây]
