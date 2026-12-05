# Nha Trang Journal — Sổ Tay Vận Hành Nhanh (Quick Reference)

Tài liệu tra cứu nhanh cho website **Nha Trang Journal** (tạp chí du lịch & bản đồ tương tác song ngữ Anh–Việt, phong cách *Quiet Luxury Editorial*).

---

## 1. Nhận diện màu sắc & Typography (`tokens.css`)

| Vai trò | Mã màu | Ghi chú |
| :--- | :--- | :--- |
| Nền giấy linen chính (`--color-bg`) | `#F5EFE4` | Nền trang chủ đạo |
| Bề mặt card sáng (`--color-surface`) | `#FAF7F1` | Card, modal, badge icon |
| Nền sâu (`--color-surface-deep`) | `#241C14` | Footer, shadow ảnh |
| Mực chữ chính (`--color-ink`) | `#2A2017` | Tiêu đề & nội dung |
| Nhấn vịnh biển (`--color-accent`) | `#1E525C` | Bản đồ, nút nhấn, nhóm Art |
| Nhóm Dining (`--color-cat-dining`) | `#854627` | Terracotta / Ẩm thực |
| Nhóm Shopping (`--color-cat-shopping`) | `#4E6145` | Olive / Thủ công & Mua sắm |

- **Font Display / Wordmark:** `Cormorant Garamond`
- **Font Body / UI:** `Be Vietnam Pro`

---

## 2. Chỉnh tone màu ảnh tự động (`nha-trang-color-grade`)

Mọi ảnh chụp từ nhiều nguồn khác nhau đều được đồng bộ về tone **Editorial Warm Linen & Coastal Film** bằng công cụ native macOS `ntj-grade` (không cần cài thêm thư viện).

- **Rule tự động:** File `GEMINI.md` tự động nhắc Agent chỉnh màu mỗi khi thêm/cập nhật ảnh trong `assets/`.
- **An toàn ảnh gốc:** Tự động sao lưu ảnh gốc vào `assets/_originals/` (đã git-ignore).
- **Không chỉnh đè 2 lần:** Ảnh đã chỉnh được gắn thẻ EXIF `NTJ-Graded` → lần chạy sau tự động bỏ qua (`[SKIP-GRADED]`).
- **Tự động bỏ qua logo & icon:** Ảnh nền trắng phẳng (như `barrique.jpg`) hoặc PNG trong suốt tự động được bỏ qua (`[SKIP-GRAPHIC]`).

### Bảng chọn Preset theo thư mục

| Thư mục / Loại ảnh | Preset | Lệnh chạy nhanh |
| :--- | :--- | :--- |
| Nhà hàng, quán ăn, café | `dining` | `.agents/skills/nha-trang-color-grade/scripts/ntj-grade --preset dining assets/places/dining/` |
| Di sản, Tháp Bà, bảo tàng, gallery | `heritage` | `.agents/skills/nha-trang-color-grade/scripts/ntj-grade --preset heritage assets/places/art/` |
| Mua sắm, thủ công, bài viết Notes | `editorial` | `.agents/skills/nha-trang-color-grade/scripts/ntj-grade --preset editorial assets/places/shopping/` |
| Ảnh Hero toàn khung / vịnh biển | `coastal` | `.agents/skills/nha-trang-color-grade/scripts/ntj-grade --preset coastal --max-size 2000 assets/hero-bay.jpg` |

### Các lệnh hay dùng khi cần tinh chỉnh

```bash
# 1. Xem trước phân tích màu (không sửa file)
.agents/skills/nha-trang-color-grade/scripts/ntj-grade --dry-run --verbose --preset dining assets/places/dining/

# 2. Chỉnh màu 1 ảnh mới
.agents/skills/nha-trang-color-grade/scripts/ntj-grade --preset dining assets/places/dining/ten-anh.jpg

# 3. Chỉnh lại ảnh đã từng grade (tự lấy lại bản gốc từ assets/_originals/, giảm cường độ còn 70%)
.agents/skills/nha-trang-color-grade/scripts/ntj-grade --regrade --preset dining --strength 0.70 assets/places/dining/ten-anh.jpg

# 4. Tắt grain film (nếu muốn ảnh sạch hơn)
.agents/skills/nha-trang-color-grade/scripts/ntj-grade --regrade --grain 0 assets/places/dining/ten-anh.jpg

# 5. Biên dịch lại binary nếu có sửa code ntj-grade.swift
swiftc -O .agents/skills/nha-trang-color-grade/scripts/ntj-grade.swift -o .agents/skills/nha-trang-color-grade/scripts/ntj-grade
```

> **Chi tiết kỹ thuật:** Xem `.agents/skills/nha-trang-color-grade/SKILL.md` và `references/tone-spec.md`.

---

## 3. Tạo & sử dụng Icon màu nước (`watercolor-icon-craft`)

Website sử dụng bộ icon **màu nước đơn sắc (monotone watercolor)** đặt trên nền kem linen. Khi cần tạo thêm icon mới, chỉ cần gọi Agent kích hoạt skill `watercolor-icon-craft`.

### 4 bảng màu khóa (1 icon = đúng 1 tông màu duy nhất)

| Chủ đề | Theme Key | Nét đậm → Loang nhạt |
| :--- | :--- | :--- |
| Biển / Coastal | `sea-blue` | `#234B7A` → `#5E89B3` |
| Đồ ăn / Đồ uống / Cocktail | `dining-wine` | `#6E2628` → `#A86460` |
| Cây cối / Thiên nhiên | `botanical-olive` | `#4B5E3F` → `#849674` |
| Café / Bakery / Thủ công | `warm-brown` | `#5C3A21` → `#A47B5B` |

### Tối ưu & nhúng icon lên web

- **Không dùng tool xóa nền AI** (sẽ làm hỏng viền loang màu nước). Giữ nguyên nền trắng `#FFFFFF` và dùng CSS `mix-blend-mode: multiply` để hòa tan vào nền kem `#F5EFE4` / `#FAF7F1`:

```css
.wc-icon {
  display: inline-block;
  width: 48px;
  height: 48px;
  object-fit: contain;
  mix-blend-mode: multiply;
  user-select: none;
  pointer-events: none;
}
```

- **Trường hợp đặt trên nền tối hoặc ghim bản đồ Leaflet:** Bọc icon trong một vòng tròn nền kem (`background: #faf7f1; border-radius: 50%; padding: 6px;`) để `mix-blend-mode: multiply` vẫn hoạt động mượt.
- **Resize hàng loạt icon về 256×256 (~10–25 KB):**
  ```bash
  bash ~/.gemini/config/skills/watercolor-icon-craft/scripts/resize_icons.sh <thu-muc-nguon> assets/icons 256
  ```
- **Lưu ý:** Không chạy `ntj-grade` lên icon màu nước (tool cũng đã tự bỏ qua).

---

## 4. Thêm địa điểm mới & Bài viết (Content Workflow)

### Thêm địa điểm (Places)
1. **Nguồn soạn thảo:** Viết/cập nhật thông tin trong `content/places.md` (Obsidian) hoặc cập nhật trực tiếp mảng `places` trong `data.js`.
2. **Ảnh địa điểm:**
   - Lưu vào đúng thư mục: `assets/places/dining/`, `assets/places/shopping/`, hoặc `assets/places/art/`.
   - Đặt tên không dấu, gạch nối theo `id` địa điểm (ví dụ: `lacala-1.jpg`, `lacala-2.jpg`).
   - Chạy `ntj-grade` để đồng bộ tone màu & resize (xem Mục 2).
3. **Cấu trúc trường bắt buộc trong `data.js`:**
   - `id`, `category` (`dining` | `shopping` | `art`), `subcategory`, `lat`, `lng`, `priceTier`
   - `address`, `images: [...]`, `tags: { en, vi }`, `links: { googleMaps, website, instagram, ... }`
   - Nội dung song ngữ: `name`, `neighborhood`, `hours`, `duration`, `summary`, `story`, `note` (`{ en, vi }`).

### Thêm bài viết (Notes / Editorial)
- Soạn thảo trong `content/notes.md`, ảnh lưu vào `assets/notes/` và chỉnh màu bằng preset `editorial`.

---

## 5. Xem trước Local, PWA Cache & Deploy

### Chạy server xem trước trên máy
```bash
python3 -m http.server 8080
# Mở trình duyệt: http://localhost:8080
```

### Checklist bắt buộc sau khi cập nhật ảnh hoặc code (`sw.js`)
Website là PWA có Service Worker cache offline. Sau khi sửa `data.js`, `styles.css`, `app.js` hoặc thay ảnh:
1. Mở `sw.js`, tăng số phiên bản ở dòng đầu tiên:
   ```js
   const CACHE_NAME = 'nha-trang-journal-v10'; // tăng +1 mỗi lần cập nhật
   ```
2. Thêm đường dẫn các ảnh mới vào mảng `APP_SHELL_ASSETS` (nếu muốn pre-cache offline).
3. Kiểm tra lại trên trình duyệt (Hard Reload `Cmd + Shift + R`).

### Cấu trúc thư mục chính
```text
nha-trang-guide/
├── index.html          # Trang chính (HTML5 + Schema.org)
├── tokens.css          # Bảng màu, font, spacing
├── base.css / styles.css
├── data.js             # Dữ liệu địa điểm, danh mục, tuyến dạo bộ
├── app.js              # Bản đồ Leaflet, My Map, lọc, đổi ngôn ngữ EN/VI
├── sw.js               # Service Worker (nhớ tăng CACHE_NAME khi update)
├── GEMINI.md           # Rule tự động chỉnh màu cho Agent
├── README.md           # Tài liệu tra cứu nhanh này
├── content/            # File Markdown nguồn (git-ignored)
├── assets/
│   ├── hero-bay.jpg & chapter-*.jpg
│   ├── places/{dining,shopping,art}/
│   ├── notes/
│   └── _originals/     # Backup ảnh gốc tự động (git-ignored)
└── .agents/
    └── skills/nha-trang-color-grade/  # Skill & tool chỉnh màu ntj-grade
```
