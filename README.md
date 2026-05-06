# Farzan Bithi - Portfolio React

Trang portfolio cá nhân được xây dựng với **React 18** + **Vite** + **React Icons**

## 📋 Cấu trúc thư mục

```
farzan-portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx & Navbar.css
│   │   ├── Hero.jsx & Hero.css
│   │   ├── About.jsx & About.css
│   │   ├── Skills.jsx & Skills.css
│   │   ├── Services.jsx & Services.css
│   │   ├── Statistics.jsx & Statistics.css
│   │   ├── Portfolio.jsx & Portfolio.css
│   │   ├── Reviews.jsx & Reviews.css
│   │   ├── Contact.jsx & Contact.css
│   │   └── Footer.jsx & Footer.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
└── .gitignore
```

## 🚀 Cách chạy dự án

### 1️⃣ **Cài đặt Node.js** (nếu chưa có)
- Tải từ: https://nodejs.org/
- Chọn phiên bản LTS (Long Term Support)

### 2️⃣ **Mở Terminal/Command Prompt**
- Windows: Nhấn `Win + R` → gõ `cmd` → Enter
- Mac/Linux: Mở Terminal

### 3️⃣ **Chuyển vào thư mục dự án**
```bash
cd "C:\Users\ASUS\OneDrive\Desktop\Test"
```

### 4️⃣ **Cài đặt dependencies (lần đầu)**
```bash
npm install
```
Hoặc nếu dùng yarn:
```bash
yarn install
```

### 5️⃣ **Chạy dự án (Development Mode)**
```bash
npm run dev
```
Hoặc:
```bash
yarn dev
```

**Kết quả:** Sẽ hiển thị URL như:
```
  VITE v5.0.0  ready in 456 ms

  ➜  Local:   http://localhost:5173/
```

### 6️⃣ **Mở trình duyệt**
- Nhấn **Ctrl + Click** vào link hoặc
- Mở trình duyệt → Gõ `http://localhost:5173`

---

## 📦 Build cho Production

Khi hoàn thành, tạo bản build sản xuất:

```bash
npm run build
```

Hoặc:
```bash
yarn build
```

Tệp sẽ được lưu ở thư mục `dist/` - sẵn sàng deploy.

---

## 🛠️ Các câu lệnh hữu ích

| Lệnh | Mô tả |
|------|-------|
| `npm run dev` | Chạy dev server (http://localhost:5173) |
| `npm run build` | Build sản xuất (tạo thư mục dist/) |
| `npm run preview` | Xem preview bản build trước khi deploy |

---

## 📝 Lưu ý

✅ **Lần đầu chạy:** Cần chạy `npm install` để tải các thư viện  
✅ **Ports:** Nếu port 5173 bị chiếm, Vite sẽ tự chọn port khác  
✅ **Hot Reload:** Lưu file → Trang sẽ tự cập nhật (không cần refresh)  
✅ **Git:** Chưa init git, nếu cần: `git init`

---

## 🎨 Tùy chỉnh

- **Ảnh profile:** Thay URL trong `Hero.jsx`
- **Màu sắc:** Sửa CSS variables trong `src/index.css`:
  ```css
  :root {
    --primary: #4a5fd4;
    --secondary: #00d4ff;
    /* ... */
  }
  ```
- **Thông tin liên hệ:** Cập nhật trong `Contact.jsx`

---

## 🆘 Gặp lỗi?

### Lỗi: "npm: command not found"
→ Node.js chưa cài hoặc chưa restart terminal

### Lỗi: "Port 5173 đã được sử dụng"
→ Kill process cũ hoặc chạy: `npm run dev -- --port 3000`

### Lỗi: "Module not found"
→ Xoá `node_modules` → Chạy lại `npm install`

---

## 📚 Công nghệ sử dụng

- **React 18.2** - UI Framework
- **Vite** - Build tool (nhanh hơn Webpack)
- **React Icons** - Icon library
- **CSS3** - Styling & Animations
- **Responsive Design** - Mobile-friendly

---

**Chúc bạn thành công!** 🎉
