# LEXICON — Đấu trường từ vựng

**Học từ vựng. Thức tỉnh sức mạnh.**

Game học từ vựng tiếng Anh 1v1 dành cho học sinh Việt Nam, với giao diện dark anime/cyber-fantasy. Mỗi câu trả lời đúng là một đòn đánh; tốc độ, độ chính xác và chuỗi combo quyết định người chiến thắng.

Ứng dụng sử dụng **React + TypeScript** và **ASP.NET Core 8 + PostgreSQL**, hỗ trợ chơi khách hoặc đăng nhập để lưu bộ từ, nhân vật và lịch sử trận đấu.

## Mục lục

- [Tính năng](#tính-năng)
- [Nhân vật](#nhân-vật)
- [Công nghệ](#công-nghệ)
- [Cài đặt và chạy](#cài-đặt-và-chạy)
- [Cách chơi](#cách-chơi)
- [Dữ liệu và đồng bộ](#dữ-liệu-và-đồng-bộ)
- [Cấu trúc dự án](#cấu-trúc-dự-án)
- [API chính](#api-chính)
- [Kiểm thử và build](#kiểm-thử-và-build)
- [Xử lý sự cố](#xử-lý-sự-cố)
- [Tài liệu chi tiết](#tài-liệu-chi-tiết)

## Tính năng

### Đấu trường từ vựng

- **Đấu Bot:** ba độ khó Dễ / Trung bình / Khó, thay đổi thời gian phản ứng và độ chính xác của Bot.
- **Solo 1v1:** hai người cùng chơi trên một thiết bị, dùng bàn phím hoặc chuột để tranh quyền ra đòn.
- **45 từ Anh–Việt có IPA**, chia thành ba chủ đề:
  - Học đường & Đời sống — Cơ bản.
  - Hành động & Tính cách — Trung cấp.
  - Học thuật & Nâng cao — IELTS/THPT.
- Tự nhập bộ từ theo định dạng `English - Tiếng Việt`, hỗ trợ **4–200 từ**.
- Phát âm tiếng Anh tự động và khi bấm biểu tượng loa bằng Speech Synthesis API.

### Chiến đấu và hình ảnh

- Mỗi bên bắt đầu với **1.000 HP**, mỗi câu hỏi có **10 giây**.
- Trả lời nhanh giúp tăng sát thương; đúng ba câu liên tiếp tự động kích hoạt tuyệt kỹ **×2 sát thương**.
- Hiệu ứng lao tới, chém năng lượng, rung màn hình, đẩy lùi và số sát thương nổi.
- **12 nhân vật** có tạo hình SVG, vũ khí, màu năng lượng và tên tuyệt kỹ riêng.
- Tải ảnh PNG/JPG/WebP để thay nhân vật; có thể khôi phục tạo hình có sẵn.
- Âm thanh tổng hợp bằng Web Audio API; nút bật/tắt điều khiển cả hiệu ứng và phát âm.
- Bố cục responsive; đấu trường desktop được thiết kế để chơi trong một màn hình.

### Tài khoản và ôn tập

- Đăng ký, đăng nhập bằng email/mật khẩu và tự làm mới JWT khi cần.
- Lưu, chọn lại và xóa bộ từ cá nhân.
- Đồng bộ lựa chọn nhân vật P1/P2 theo tài khoản.
- Tự lưu kết quả, độ chính xác, combo cao nhất, thời gian phản hồi và sát thương.
- Lịch sử trận đấu có phân trang; sổ tay từ sai có IPA, nghĩa và phát âm.
- Tái đấu ngay hoặc bắt đầu trận ôn tập tập trung vào các từ vừa sai.

## Nhân vật

| Nhân vật | Tuyệt kỹ |
|---|---|
| Hiệp Sĩ Bóng Tối | Lãnh Chúa Bóng Tối |
| Kiếm Sĩ Hắc Lang | Hắc Lang Trảm |
| Nữ Vương Hỏa Phượng | Phượng Hoàng Niết Bàn |
| Pháp Sư Băng Nguyệt | Vĩnh Dạ Băng Phong |
| Chiến Binh Lôi Đình | Thiên Lôi Phán Quyết |
| Sát Thủ Huyết Ảnh | Huyết Ảnh Liên Trảm |
| Cung Thủ Tinh Linh | Vạn Tiễn Tinh Quang |
| Sứ Giả Tử Vong | U Minh Đoạt Hồn |
| Hộ Vệ Thái Dương | Thái Dương Thánh Phán |
| Long Kỵ Sĩ Hắc Viêm | Hắc Long Diệt Thế |
| Tinh Sứ Thiên Hà | Thiên Hà Sụp Đổ |
| Võ Sư Linh Hồn | Linh Hồn Bạo Quyền |

Chọn riêng nhân vật cho hai bên tại sảnh. Tất cả dùng cùng lượng HP và công thức sát thương để giữ cân bằng.

## Công nghệ

| Thành phần | Công nghệ |
|---|---|
| Frontend | React 19, TypeScript, Vite 7 |
| Giao diện | Tailwind CSS 4, Lucide React, SVG, CSS animations |
| Âm thanh và phát âm | Web Audio API, Speech Synthesis API |
| Backend | ASP.NET Core 8 Web API, Entity Framework Core 8 |
| Cơ sở dữ liệu | PostgreSQL, Npgsql |
| Xác thực | JWT, refresh token, BCrypt |
| Kiểm thử backend | xUnit, ASP.NET Core MVC Testing, PostgreSQL thật |

## Cài đặt và chạy

### 1. Yêu cầu môi trường

- **Node.js 20.19+ hoặc 22.12+** và npm.
- **.NET 8 SDK**.
- **PostgreSQL** đang chạy; mặc định sử dụng cổng `5432`.
- Trình duyệt hiện đại, chẳng hạn Chrome hoặc Edge.

### 2. Cấu hình và chạy backend

Mở terminal trong thư mục `backend/server`.

Backend đọc cấu hình từ `appsettings.json`, `appsettings.Development.json`, biến môi trường hoặc User Secrets. Có thể ghi đè cấu hình bằng PowerShell:

```powershell
$env:ConnectionStrings__DefaultConnection = "Host=localhost;Port=5432;Database=visual_language_learning;Username=postgres;Password=YOUR_PASSWORD"
$env:Jwt__Key = "YOUR_RANDOM_SECRET_WITH_AT_LEAST_32_BYTES"
$env:Jwt__Issuer = "http://localhost:5000"
$env:Jwt__Audience = "http://localhost:5173"

dotnet restore
dotnet run
```

Thay các giá trị mẫu bằng cấu hình của máy. Khóa JWT phải dài ít nhất **32 byte**. ASP.NET Core không tự nạp file `.env`.

Backend chạy tại **http://localhost:5000**. Khi khởi động, ứng dụng tự áp dụng migrations và thêm ba bộ từ mặc định còn thiếu vào PostgreSQL.

### 3. Chạy frontend

Mở terminal thứ hai trong thư mục `frontend`:

```powershell
npm install
npm run dev
```

Mở **http://localhost:5173** để vào sảnh đấu.

Mặc định frontend gọi `/api` thông qua Vite proxy tới backend cổng `5000`. Nếu API ở địa chỉ khác, tạo `frontend/.env` dựa trên [`.env.example`](frontend/.env.example) và đặt URL gốc:

```dotenv
VITE_API_URL=http://localhost:5000
```

Không thêm `/api` ở cuối URL; khởi động lại Vite sau khi đổi biến môi trường.

## Cách chơi

1. Chọn **Đấu với Bot** hoặc **Solo 1v1** tại sảnh.
2. Chọn độ khó, chủ đề từ vựng và nhân vật cho hai bên.
3. Bấm **Bắt đầu chiến đấu**.
4. Chọn nghĩa tiếng Việt đúng của từ tiếng Anh trước đối thủ.

| Người chơi | Bàn phím | Chuột |
|---|---|---|
| P1 | `1`, `2`, `3`, `4` | Bấm trực tiếp đáp án A–D |
| P2 | `7`, `8`, `9`, `0` | Bấm nút P2 dưới đáp án |

**Cơ chế chiến đấu:**

- Trả lời đúng gây **120 sát thương cơ bản + tối đa 80 điểm thưởng tốc độ**.
- Trả lời sai khiến đối thủ phản công. Hết 10 giây, P1 nhận đòn.
- Đúng ba câu liên tiếp tự động tung tuyệt kỹ với sát thương gấp đôi.
- Bị đối thủ ra đòn sẽ ngắt chuỗi combo.
- Đưa HP đối thủ về 0 để chiến thắng.

**Tự nhập bộ từ:** mỗi dòng là một cặp, cách nhau bằng dấu ` - `:

```text
courageous - Dũng cảm
confident - Tự tin
creative - Sáng tạo
patient - Kiên nhẫn
```

Từ tự nhập không tự sinh IPA. Khi đăng nhập, có thể đặt tên và lưu bộ từ vào tài khoản.

## Dữ liệu và đồng bộ

- **Chơi khách:** dùng bộ từ mặc định hoặc tự nhập bộ từ cho phiên hiện tại; lựa chọn nhân vật được nhớ trên trình duyệt.
- **Đã đăng nhập:** bộ từ cá nhân, lựa chọn nhân vật và các trận đã lưu gắn với tài khoản, có thể tải lại trên thiết bị khác.
- **Kết thúc trận:** game tự gửi kết quả lên máy chủ. Nếu lưu lỗi, bấm **Lưu lại** trên màn kết quả trước khi rời trang. Gửi lại cùng mã trận không tạo thêm bản ghi.
- **Sổ tay ôn tập:** tổng hợp tối đa 200 từ sai từ 200 trận gần nhất, ưu tiên những từ bị nhầm nhiều lần.
- **Khi chưa kết nối máy chủ:** game dùng bộ 45 từ tích hợp để tiếp tục luyện tập.
- **Ảnh nhân vật tự tải:** chỉ giữ trong phiên trình duyệt, hỗ trợ PNG/JPG/WebP tối đa 12 MB mỗi ảnh.

Ba bảng dữ liệu của đấu trường là `ArenaDecks`, `ArenaMatches` và `ArenaProfiles`, liên kết với bảng tài khoản `Users`.

## Cấu trúc dự án

```text
visual-language-learning/
├── frontend/
│   ├── public/                     # Tài nguyên tĩnh
│   ├── src/
│   │   ├── main.jsx                # Điểm khởi chạy frontend
│   │   ├── game/
│   │   │   ├── App.tsx             # Điều hướng và trạng thái ứng dụng
│   │   │   ├── Lobby.tsx           # Sảnh và thiết lập trận
│   │   │   ├── BattleArena.tsx     # HP, Bot, thời gian, combo
│   │   │   ├── CharacterStage.tsx  # Nhân vật và hiệu ứng chiến đấu
│   │   │   ├── NewCharacterArt.tsx # SVG của 10 nhân vật bổ sung
│   │   │   ├── CharacterProvider.tsx # Bảng chọn nhân vật
│   │   │   ├── QuestionPanel.tsx   # Câu hỏi và đáp án
│   │   │   ├── ResultModal.tsx     # Kết quả và ôn từ sai
│   │   │   ├── BackendContext.tsx # Phiên đăng nhập và bộ từ
│   │   │   ├── BackendToolbar.tsx # Tài khoản và lịch sử
│   │   │   ├── CloudSync.tsx       # Đồng bộ dữ liệu
│   │   │   ├── arenaApi.ts         # Client API đấu trường
│   │   │   ├── characterData.ts    # Dữ liệu 12 chiến binh
│   │   │   ├── vocabData.ts        # Bộ từ dự phòng
│   │   │   └── soundEffects.ts     # Âm thanh và phát âm
│   │   └── utils/                  # HTTP client và tiện ích chung
│   ├── .env.example
│   └── package.json
├── backend/
│   ├── server/
│   │   ├── Controllers/            # API tài khoản, từ vựng, đấu trường
│   │   ├── Models/                 # Entity và DTO
│   │   ├── Data/                   # DbContext, seeder, bộ từ mặc định
│   │   ├── Migrations/             # Lịch sử thay đổi schema
│   │   ├── Program.cs              # Cấu hình và khởi chạy API
│   │   └── server.csproj
│   ├── server.Tests/               # Integration test
│   └── ARENA.md                    # Tài liệu backend chi tiết
└── README.md
```

## API chính

Các endpoint yêu cầu đăng nhập sử dụng header `Authorization: Bearer <token>`.

| Phương thức | Endpoint | Chức năng | Xác thực |
|---|---|---|---|
| POST | `/api/auth/register` | Đăng ký tài khoản | Công khai |
| POST | `/api/auth/login` | Đăng nhập | Công khai |
| POST | `/api/auth/refresh-token` | Làm mới phiên | Access token và refresh token trong body |
| POST | `/api/auth/logout` | Thu hồi refresh token | JWT |
| GET | `/api/arena/decks` | Lấy bộ từ mặc định và bộ từ của tài khoản | Tùy chọn |
| POST | `/api/arena/decks` | Tạo bộ từ cá nhân | JWT |
| DELETE | `/api/arena/decks/{id}` | Xóa bộ từ của mình | JWT |
| GET / PUT | `/api/arena/profile` | Đọc / lưu lựa chọn nhân vật | JWT |
| POST | `/api/arena/matches` | Lưu kết quả trận đấu | JWT |
| GET | `/api/arena/matches?page=1&pageSize=10` | Xem lịch sử có phân trang | JWT |
| GET | `/api/arena/review` | Lấy sổ tay từ sai | JWT |

Chi tiết payload, giới hạn dữ liệu và mã phản hồi có trong [tài liệu API đấu trường](backend/ARENA.md#api-đấu-trường).

## Kiểm thử và build

### Frontend

Trong thư mục `frontend`:

```powershell
npm run typecheck
npm run build
npm run preview
```

`typecheck` kiểm tra TypeScript của game; `build` xuất bản production vào `frontend/dist`; `preview` mở bản build để xem thử tại địa chỉ Vite thông báo.

### Backend

Trong thư mục `backend`:

```powershell
dotnet build server/server.csproj
dotnet test server.Tests/server.Tests.csproj
```

Bốn integration test kiểm tra quyền truy cập, dữ liệu riêng giữa các tài khoản, validation, lưu nhân vật, chống trùng kết quả, phân trang và tổng hợp từ sai. Test dùng PostgreSQL thật, tự tạo database tạm `lexicon_test_*` rồi xóa sau khi chạy; tài khoản PostgreSQL chạy test cần quyền tạo database.

### Triển khai production

Frontend cần reverse proxy `/api` tới ASP.NET Core, hoặc cấu hình `VITE_API_URL` trước khi build. Nếu frontend và backend khác origin, thêm origin frontend vào chính sách CORS trong `backend/server/Program.cs`.

## Xử lý sự cố

| Hiện tượng | Cách kiểm tra |
|---|---|
| Hiển thị “Đang dùng bộ từ có sẵn” | Kiểm tra backend cổng `5000`, kết nối PostgreSQL và cấu hình `VITE_API_URL`; bấm kết nối lại tại sảnh. |
| Backend không khởi động do JWT | Kiểm tra `Jwt:Key` đã cấu hình và đủ ít nhất 32 byte. |
| Backend báo lỗi migration hoặc kết nối dữ liệu | Kiểm tra dịch vụ PostgreSQL, tên database, thông tin đăng nhập và quyền của tài khoản; xem log terminal backend. |
| Không lưu được trận đấu | Kiểm tra phiên đăng nhập và backend; bấm **Lưu lại** trên màn kết quả. |
| Không nghe phát âm | Kiểm tra nút âm thanh, bấm biểu tượng loa cạnh từ và khả năng hỗ trợ giọng tiếng Anh của trình duyệt/hệ điều hành. |

## Tài liệu chi tiết

- [Backend, cấu hình PostgreSQL và API](backend/ARENA.md)
- [Cách chơi và các module frontend](frontend/src/game/README.md)
- [Cấu hình môi trường frontend mẫu](frontend/.env.example)

---

**Mỗi từ bạn biết là một đòn đánh. Mỗi trận chiến là một bước tiến.**
