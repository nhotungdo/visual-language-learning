# LEXICON — Đấu trường từ vựng

Ứng dụng React + TypeScript, Tailwind CSS và Lucide, chạy trực tiếp trong trình duyệt.

Game đã kết nối với ASP.NET Core 8 + PostgreSQL: đăng ký/đăng nhập, bộ từ cá nhân, kết quả trận đấu, sổ tay từ sai và đồng bộ lựa chọn nhân vật. Hướng dẫn backend và API: [`backend/ARENA.md`](../../../backend/ARENA.md).

## Chạy ứng dụng

Từ thư mục `frontend`:

```sh
npm install
npm run dev
```

- `npm run typecheck`: kiểm tra TypeScript cho game.
- `npm run build`: tạo bản production trong `dist`.
- `npm run preview`: xem bản production.

Để bật lưu dữ liệu, chạy backend trong thư mục `backend/server` bằng `dotnet run`. Backend dùng cổng `5000`, frontend dùng `5173`. Mặc định frontend gọi `/api` qua Vite proxy; có thể cấu hình `VITE_API_URL` trong `frontend/.env` nếu dùng máy chủ khác.

## Dữ liệu tài khoản

- Bấm **Đăng nhập / Đăng ký** tại sảnh để dùng tài khoản email/mật khẩu hiện có hoặc tạo tài khoản mới.
- Bộ từ mặc định được lấy từ PostgreSQL; khi chưa kết nối, game dùng 45 từ tích hợp để tiếp tục luyện tập.
- Khi tự nhập bộ từ, bật **Lưu bộ từ vào tài khoản** và đặt tên. Bộ từ có thể chọn lại sau khi tải trang hoặc đăng nhập trên thiết bị khác. Hỗ trợ 4–200 từ khác nhau; có thể xóa bộ từ cá nhân đang chọn.
- Lựa chọn nhân vật P1/P2 tự đồng bộ với tài khoản sau khi đăng nhập; ảnh nhân vật tự tải vẫn chỉ dùng trong phiên trình duyệt.
- Kết thúc trận sẽ tự lưu kết quả, thống kê của hai bên và từ sai. Nếu lưu thất bại, chọn **Lưu lại** trên màn kết quả trước khi rời trang. Cùng một mã trận gửi lại nhiều lần vẫn chỉ tạo một bản ghi.
- **Lịch sử & Ôn tập** hiển thị các trận đã lưu, có phân trang; sổ tay tổng hợp từ sai trong 200 trận gần nhất và bắt đầu trận ôn tập tập trung.

## Chơi game

- Chọn Đấu Bot và độ khó, hoặc Solo 1v1 trên cùng thiết bị.
- Người chơi 1: phím **1 / 2 / 3 / 4**, hoặc nhấp vào đáp án.
- Người chơi 2: phím **7 / 8 / 9 / 0**, hoặc nút P2 bên dưới đáp án.
- Mỗi bên bắt đầu với 1.000 HP. Đúng: 120 sát thương + tối đa 80 điểm tốc độ; sai: đối thủ phản công. Hết giờ: P1 nhận đòn.
- Ba câu đúng liên tiếp tự động tung tuyệt kỹ sát thương gấp đôi. Đối thủ ra đòn sẽ ngắt combo.
- Nút loa ở thanh đầu trang điều khiển cả âm thanh và phát âm tự động; nút loa cạnh từ phát âm lại.
- Nút đổi ảnh nhân vật nhận PNG, JPG hoặc WebP (tối đa 12 MB). Ảnh được giữ trong phiên hiện tại bằng URL cục bộ.
- Nút **Chọn nhân vật** ở sảnh hoặc tên nhân vật dưới chân đấu sĩ mở bộ sưu tập 12 chiến binh. Chọn riêng cho P1 và P2/Bot; lựa chọn được lưu trên trình duyệt. Chọn chiến binh có sẵn sẽ thay ảnh tự tải của bên đó.
- 10 chiến binh mới: Nữ Vương Hỏa Phượng, Pháp Sư Băng Nguyệt, Chiến Binh Lôi Đình, Sát Thủ Huyết Ảnh, Cung Thủ Tinh Linh, Sứ Giả Tử Vong, Hộ Vệ Thái Dương, Long Kỵ Sĩ Hắc Viêm, Tinh Sứ Thiên Hà và Võ Sư Linh Hồn. Mỗi nhân vật có tranh SVG, vũ khí, hệ năng lượng, tiểu sử và tên tuyệt kỹ riêng. Màu hào quang và đòn đánh đi theo nhân vật; tất cả cùng 1.000 HP và công thức sát thương.
- Bộ từ tự nhập: ít nhất 4 dòng `English - Tiếng Việt`. Từ tự nhập không tự sinh IPA.
- Màn kết quả có thống kê của người chơi, IPA, nghĩa và phát âm các từ sai. Chọn ôn tập để tái đấu với riêng những từ đó (đáp án nhiễu được bổ sung từ bộ từ có sẵn).

## Cấu trúc

- `App.tsx`: điều hướng, cài đặt âm thanh, thay ảnh nhân vật.
- `Lobby.tsx`: chọn chế độ, độ khó, chủ đề và nhập bộ từ.
- `BattleArena.tsx`: vòng đấu, thời gian, Bot, HP, combo và kết quả.
- `CharacterStage.tsx`: tranh SVG nguyên bản, sân đấu và hiệu ứng chiến đấu.
- `characterData.ts`: dữ liệu 12 chiến binh, vũ khí, màu năng lượng và tuyệt kỹ.
- `NewCharacterArt.tsx`: tạo hình SVG riêng cho 10 nhân vật mới.
- `CharacterContext.ts` / `CharacterProvider.tsx`: lựa chọn P1/P2, lưu trên trình duyệt và bảng chọn có xem trước, hỗ trợ bàn phím.
- `QuestionPanel.tsx`: câu hỏi, phát âm, đáp án và điều khiển 1v1.
- `ResultModal.tsx`: thống kê và sổ tay từ sai.
- `arenaApi.ts`: client TypeScript cho API đấu trường, dùng chung JWT và refresh token với ứng dụng hiện có.
- `BackendContext.tsx`: phiên đăng nhập, bộ từ từ máy chủ và chế độ dự phòng.
- `BackendToolbar.tsx`: đăng ký/đăng nhập, lịch sử và ôn từ sai theo tài khoản.
- `CloudSync.tsx`: đồng bộ lựa chọn nhân vật và kết quả trận đấu, có thử lại khi lỗi.
- `soundEffects.ts`: Web Audio API và Speech Synthesis API.
- `vocabData.ts`: 45 từ Anh–Việt có IPA trong ba chủ đề.
- `game.css`: bố cục responsive, mỹ thuật và hiệu ứng CSS.
- `characters.css`: giao diện bộ sưu tập nhân vật responsive.
- `backend.css`: giao diện tài khoản, lịch sử và trạng thái đồng bộ.

Giao diện mặc định được nạp qua `src/main.jsx`. Chế độ chơi khách vẫn hoạt động khi chưa có backend; tính năng tài khoản và lưu dữ liệu sử dụng PostgreSQL. Phát âm và hiệu ứng âm thanh không cần khóa API.
