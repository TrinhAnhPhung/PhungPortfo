# 🎯 HƯỚNG DẪN CHẠY DỰ ÁN PORTFOLIO REACT

## ⚡ TÓM TẮT NHANH

```bash
# Bước 1: Vào thư mục dự án
cd "C:\Users\ASUS\OneDrive\Desktop\Test"

# Bước 2: Cài đặt thư viện (lần đầu)
npm install

# Bước 3: Chạy dự án
npm run dev

# Bước 4: Mở http://localhost:5173 trên trình duyệt
```

---

## 📋 HƯỚNG DẪN CHI TIẾT

### **BƯỚC 1: Kiểm tra Node.js**

**Tại sao?** Vì dự án React cần Node.js để chạy

**Cách kiểm tra:**
1. Mở **Command Prompt** (Windows) hoặc **Terminal** (Mac/Linux)
   - Windows: Nhấn `Win + R` → gõ `cmd` → Enter
   - Mac: Command + Space → gõ `terminal` → Enter

2. Gõ lệnh này:
```bash
node --version
```

**Kết quả:**
- ✅ Nếu hiện `v18.x.x` (hoặc cao hơn) → **Đã cài xong**
- ❌ Nếu hiện "không tìm thấy command" → **Cần cài Node.js**

**Cài đặt Node.js:**
1. Truy cập: https://nodejs.org/
2. Tải **LTS** (Long Term Support - khuyên dùng)
3. Cài đặt bình thường
4. Restart máy tính
5. Kiểm tra lại: `node --version`

---

### **BƯỚC 2: Mở thư mục dự án trong Terminal**

**Cách 1: Command Prompt (Windows)**
```bash
cd C:\Users\ASUS\OneDrive\Desktop\Test
```

**Cách 2: Git Bash (tiện hơn)**
1. Nhấp chuột phải vào thư mục
2. Chọn "Git Bash Here"

**Cách 3: VS Code (khuyên dùng)**
1. Mở VS Code
2. Mở thư mục: File → Open Folder → Chọn thư mục
3. Mở Terminal: Ctrl + `
4. Terminal sẽ tự vào đúng thư mục

---

### **BƯỚC 3: Cài đặt dependencies (lần đầu)**

**Là gì?** Tải tất cả các thư viện cần thiết (React, Vite, icons, v.v.)

**Lệnh:**
```bash
npm install
```

**Thời gian:** ~2-3 phút (tùy tốc độ internet)

**Kết quả:**
- Sẽ tạo thư mục `node_modules/`
- File `package-lock.json` sẽ được cập nhật

⏭️ **Chỉ chạy lần đầu! Những lần sau không cần chạy lại.**

---

### **BƯỚC 4: Chạy dự án**

**Lệnh chạy Development Server:**
```bash
npm run dev
```

**Kết quả sẽ hiển thị:**
```
VITE v5.0.0  ready in 456 ms

➜  Local:   http://localhost:5173/
➜  press h to show help
```

---

### **BƯỚC 5: Mở trang web**

**Cách 1: Click vào link**
- Giữ **Ctrl** + Click vào link `http://localhost:5173/`
- Trang sẽ tự mở trên trình duyệt

**Cách 2: Gõ URL**
- Mở trình duyệt (Chrome, Firefox, Edge, v.v.)
- Gõ vào thanh địa chỉ: `http://localhost:5173`
- Nhấn Enter

**Kết quả:** 🎉 Trang Portfolio sẽ hiển thị!

---

## 🔄 THAY ĐỔI CODE - AUTO RELOAD

✨ **Tính năng tuyệt vời của Vite:**

Khi bạn **lưu file** (Ctrl + S), trang sẽ **tự cập nhật** mà không cần nhấn F5!

**Ví dụ:**
1. Mở file `src/App.jsx`
2. Thay đổi gì đó
3. Lưu (Ctrl + S)
4. Trang web tự cập nhật ngay lập tức ✨

---

## 🛑 DỪNG DỰ ÁN

**Để tắt development server:**
1. Nhấn **Ctrl + C** trên Terminal
2. Gõ **Y** nếu được hỏi
3. Done! Server sẽ dừng

---

## 🏗️ BUILD LÀM PRODUCTION (Khi hoàn thành)

Khi hoàn thành dự án, tạo bản build sản xuất để deploy:

```bash
npm run build
```

**Kết quả:**
- Tạo thư mục `dist/`
- Chứa tất cả file tối ưu sẵn sàng deploy

**Test bản build:**
```bash
npm run preview
```

---

## 🎨 CẤU TRÚC THÀNH PHẦN (Components)

Dự án chia thành các component nhỏ:

```
Home
├── Navbar (thanh điều hướng)
├── Hero (banner chính)
├── About (giới thiệu)
├── Skills (kỹ năng)
├── Services (dịch vụ)
├── Statistics (thống kê)
├── Portfolio (dự án)
├── Reviews (nhận xét)
├── Contact (liên hệ)
└── Footer (chân trang)
```

**Mỗi component có 2 file:**
- `.jsx` - Code React
- `.css` - Styling riêng

---

## 📝 TÙY CHỈNH DỰ ÁN

### **Thay ảnh profile**
File: `src/components/Hero.jsx` → Tìm dòng:
```jsx
src="https://via.placeholder.com/400..."
```
Thay thành link ảnh của bạn

### **Thay tên/thông tin**
File: `src/components/Navbar.jsx`, `Hero.jsx`, `Contact.jsx`, v.v.

### **Thay đổi màu sắc**
File: `src/index.css` → Chỉnh CSS variables:
```css
:root {
  --primary: #4a5fd4;      /* Xanh chính */
  --secondary: #00d4ff;    /* Xanh phụ */
  --bg: #0a0a0a;           /* Màu nền */
}
```

---

## 🆘 CÁC LỖI THƯỜNG GẶP

### ❌ Lỗi: "npm: command not found"
**Giải pháp:**
- Node.js chưa cài hoặc chưa restart terminal
- Restart Command Prompt hoặc máy tính
- Kiểm tra lại: `node --version`

### ❌ Lỗi: "Port 5173 đã được sử dụng"
**Giải pháp 1:** Thoát app khác đang dùng port này
**Giải pháp 2:** Dùng port khác:
```bash
npm run dev -- --port 3000
```

### ❌ Lỗi: "Cannot find module"
**Giải pháp:**
```bash
rm -rf node_modules
npm install
```

### ❌ Khi reload page, lỗi 404
**Giải pháp:** Bình thường trong dev mode, không sao. Lúc build production sẽ ổn.

---

## 💡 MẸO & MÁCH NHỏ

| 🎯 Muốn làm gì | 📝 Cách làm |
|---|---|
| Mở DevTools | F12 hoặc Ctrl + Shift + I |
| Reload trang | F5 hoặc Ctrl + R |
| Hard refresh | Ctrl + Shift + R |
| Chỉnh CSS nhanh | DevTools → Elements → chỉnh trực tiếp |
| Format code | Ctrl + Shift + F (VS Code) |
| Search file | Ctrl + P (VS Code) |

---

## 📦 DEPLOY TRANG WEB (Upload lên mạng)

Sau khi `npm run build`, bạn có thể deploy lên:

- **Vercel** (khuyên nhất): https://vercel.com
- **Netlify**: https://netlify.com
- **GitHub Pages**: https://pages.github.com
- **Firebase Hosting**: https://firebase.google.com

---

## 🎓 TÌM HIỂU THÊM

- React docs: https://react.dev
- Vite docs: https://vitejs.dev
- React Icons: https://react-icons.github.io/react-icons

---

## ✅ CHECKLIST TRƯỚC KHI DEPLOY

- [ ] Kiểm tra tất cả links hoạt động
- [ ] Test trên mobile (Ctrl + Shift + M)
- [ ] Thay ảnh profile & thông tin cá nhân
- [ ] Kiểm tra spelling & typo
- [ ] Chạy `npm run build`
- [ ] Không có lỗi console

---

**Xong! Chúc bạn thành công! 🚀**

Nếu có vấn đề, kiểm tra:
1. Node.js version
2. Folder path chính xác
3. npm install đã chạy
4. Terminal còn running?
