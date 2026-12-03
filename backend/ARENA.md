# Backend LEXICON — Đấu trường từ vựng

## Chạy full-stack

Yêu cầu: .NET 8 SDK, PostgreSQL, Node.js 20.19+ hoặc 22.12+.

### Backend

Từ thư mục `backend/server`:

```powershell
dotnet restore
dotnet run
```

API chạy ở `http://localhost:5000`. Khi khởi động, Entity Framework tự áp dụng migrations và seed ba bộ từ tiếng Anh (45 từ có IPA) từ `Data/arena-topics.json`. Seed chỉ thêm các bộ mặc định còn thiếu, không ghi đè bộ từ cá nhân.

Cấu hình đọc theo cơ chế tiêu chuẩn của ASP.NET Core: `appsettings.json`, `appsettings.Development.json`, biến môi trường hoặc User Secrets. Các khóa cần có:

- `ConnectionStrings:DefaultConnection`: chuỗi kết nối PostgreSQL.
- `Jwt:Key`: khóa JWT ít nhất 32 byte.
- `Jwt:Issuer` và `Jwt:Audience`: phải khớp giữa khâu phát và kiểm tra token.

Ví dụ ghi đè bằng PowerShell trước khi chạy:

```powershell
$env:ConnectionStrings__DefaultConnection = "Host=localhost;Port=5432;Database=visual_language_learning;Username=postgres;Password=YOUR_PASSWORD"
$env:Jwt__Key = "YOUR_RANDOM_SECRET_WITH_AT_LEAST_32_BYTES"
$env:Jwt__Issuer = "http://localhost:5000"
$env:Jwt__Audience = "http://localhost:5173"
dotnet run
```

ASP.NET Core không tự đọc file `.env`. Nếu dùng `.env`, cần một công cụ nạp chúng vào môi trường tiến trình.

Có thể áp dụng schema thủ công từ `backend/server`:

```powershell
dotnet ef database update
```

Migration `20261203094856_AddArenaGame` tạo ba bảng `ArenaDecks`, `ArenaMatches`, `ArenaProfiles`, cùng khóa ngoại tới `Users`.

### Frontend

Từ thư mục `frontend`, ở terminal khác:

```powershell
npm install
npm run dev
```

Mở `http://localhost:5173`. Mặc định API dùng đường dẫn tương đối `/api`; Vite proxy tới backend cổng `5000`. Để dùng backend khác, cấu hình `VITE_API_URL` trong `frontend/.env` thành URL gốc (không có hậu tố `/api`) rồi khởi động lại Vite.

Khi triển khai production, đặt reverse proxy `/api` tới ASP.NET Core hoặc cấu hình `VITE_API_URL` lúc build và thêm origin frontend vào chính sách CORS. Danh sách origin hiện hỗ trợ localhost:5173, 127.0.0.1:5173 và localhost:3000.

## Luồng sử dụng

1. Bấm **Đăng nhập / Đăng ký**, sử dụng tài khoản email/mật khẩu sẵn có của hệ thống hoặc đăng ký mới.
2. Chọn nhân vật cho hai bên. Lựa chọn được lưu theo tài khoản; tài khoản mới dùng lựa chọn cục bộ hiện tại làm lựa chọn ban đầu.
3. Nhập bộ từ, đặt tên và bật lưu tài khoản. Bộ từ cá nhân xuất hiện trong danh sách chủ đề với dấu ★.
4. Chơi một trận. Màn kết quả hiển thị trạng thái lưu; nếu lỗi, bấm **Lưu lại** trước khi rời màn hình.
5. Mở **Lịch sử & Ôn tập** để xem thống kê, ôn các từ sai của một trận hoặc ôn sổ tay tổng hợp.

JWT và refresh token dùng chung với `/api/auth/*` hiện có. Client tự thử refresh một lần khi gặp 401; các yêu cầu đồng thời dùng chung một lần refresh. Đăng xuất xóa phiên ở trình duyệt và thu hồi refresh token trên backend.

## API đấu trường

Các API riêng tư lấy `UserId` từ JWT, không nhận ID chủ sở hữu từ client.

| Method | Endpoint | Xác thực | Mô tả |
|---|---|---|---|
| GET | `/api/arena/decks` | Tùy chọn | Bộ từ mặc định + bộ từ của tài khoản hiện tại |
| POST | `/api/arena/decks` | JWT | Tạo bộ từ cá nhân |
| DELETE | `/api/arena/decks/{id}` | JWT | Xóa bộ từ của chính mình |
| GET | `/api/arena/profile` | JWT | Lựa chọn nhân vật và `hasProfile` |
| PUT | `/api/arena/profile` | JWT | Lưu nhân vật P1/P2 |
| POST | `/api/arena/matches` | JWT | Lưu kết quả, an toàn khi gửi lại cùng mã trận |
| GET | `/api/arena/matches?page=1&pageSize=10` | JWT | Lịch sử, tối đa 50 trận/trang |
| GET | `/api/arena/review` | JWT | Tối đa 200 từ sai, tổng hợp 200 trận gần nhất |

### Tạo bộ từ

```json
{
  "title": "Tính cách",
  "words": [
    { "en": "courageous", "vi": "Dũng cảm", "ipa": "/kəˈreɪdʒəs/" },
    { "en": "patient", "vi": "Kiên nhẫn", "ipa": "/ˈpeɪʃnt/" },
    { "en": "creative", "vi": "Sáng tạo", "ipa": "/kriˈeɪtɪv/" },
    { "en": "confident", "vi": "Tự tin", "ipa": "/ˈkɒnfɪdənt/" }
  ]
}
```

Tên tối đa 80 ký tự. Bộ từ có 4–200 cặp, từ tiếng Anh khác nhau (không phân biệt hoa/thường); từ tối đa 60 ký tự, nghĩa tối đa 100 ký tự, IPA tối đa 120 ký tự.

### Lưu nhân vật

```json
{ "playerOne": "phoenix", "playerTwo": "monk" }
```

ID hợp lệ: `shadow-knight`, `wolf-swordsman`, `phoenix`, `frost`, `thunder`, `assassin`, `archer`, `reaper`, `guardian`, `dragon`, `oracle`, `monk`.

### Lưu kết quả

Payload gồm `id` (UUID do client tạo một lần cho mỗi trận), `mode`, `difficulty`, `topic`, `characters` (2 ID), `winner` (0 hoặc 1), `rounds`, `stats` (2 phần tử), `missed` (các cặp từ). Mỗi phần tử thống kê có `correct`, `attempts`, `maxCombo`, `responseTotal` (giây), `damage`.

- Trận mới trả `201`; gửi lại cùng ID của chính tài khoản trả `200` với bản đã lưu, không tạo thêm bản ghi.
- Thống kê có kiểm tra giới hạn và tính nhất quán cơ bản. Đây là dữ liệu luyện tập do client báo cáo.
- Bản ghi lưu snapshot nhân vật, chủ đề và từ sai; xóa bộ từ cá nhân không làm mất lịch sử trận.
- Sổ tay nhóm từ không phân biệt hoa/thường, đếm số trận có từ sai và ưu tiên từ bị nhầm nhiều nhất.
- API trả `400` khi dữ liệu không hợp lệ, `401` khi chưa đăng nhập/hết phiên, `404` khi bộ từ không thuộc tài khoản, `409` khi mã trận đã thuộc tài khoản khác, `503` khi cơ sở dữ liệu không sẵn sàng.

## Kiểm thử

Từ thư mục `backend`:

```powershell
dotnet test server.Tests/server.Tests.csproj
```

Bốn bài integration test chạy qua HTTP với ASP.NET Core và PostgreSQL thật, áp dụng migrations/seed thật. Chúng kiểm tra quyền truy cập, cô lập dữ liệu giữa tài khoản, validation, lưu nhân vật, chống trùng kết quả khi gửi đồng thời, phân trang và tổng hợp từ sai.

Test tự tạo database tạm tên `lexicon_test_*` và xóa sau khi chạy, dùng cấu hình kết nối của backend. Tài khoản PostgreSQL chạy test cần quyền tạo database.

Frontend:

```powershell
npm run typecheck
npm run build
```
