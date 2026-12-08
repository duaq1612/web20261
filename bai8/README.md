# Bài 8 — Fullstack Quản lý Người dùng & Phân quyền RBAC (IT4409)

## Cấu trúc thư mục
```
bai8/
├── backend/
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── seed.js
│   ├── server.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── Permission.js
│   │   ├── Role.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── permissions.js
│   │   ├── roles.js
│   │   └── users.js
│   └── utils/
│       ├── http.js
│       └── rbac.js
├── frontend/
│   └── index.html
└── postman/
    └── RBAC_T01_T24.postman_collection.json
```

## Chạy ở máy local
1. Cài đặt dependencies Backend:
   ```bash
   cd bai8/backend
   npm install
   cp .env.example .env
   ```
2. Điền `MONGODB_URI`, `JWT_SECRET` vào `.env`, sau đó seed dữ liệu:
   ```bash
   npm run seed
   npm start
   ```
3. Mở `bai8/frontend/index.html` bằng **VS Code Live Server** (`http://127.0.0.1:5500/bai8/frontend/index.html`).

## Đẩy lên GitHub (`https://github.com/duaq1612/web20261`)
```bash
git clone https://github.com/duaq1612/web20261.git
cd web20261
# Giải nén thư mục bai8/ vào đây
git status
git add bai8/
git commit -m "feat(bai8): complete fullstack RBAC backend, frontend, and postman tests"
git push origin main
```

## Triển khai online
1. **MongoDB Atlas**: Tạo cluster M0 (miễn phí), database `it4409_rbac`, mở Network Access `0.0.0.0/0` để Render kết nối được.
2. **Backend (Render)**:
   - Tạo Web Service mới, kết nối repo `duaq1612/web20261`.
   - **Root Directory**: `bai8/backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - Thêm biến môi trường: `MONGODB_URI`, `JWT_SECRET`, `ACCESS_TOKEN_TTL=3600`, `CORS_ORIGINS=https://duaq1612.github.io`
3. **Frontend (GitHub Pages hoặc Netlify)**:
   - Cập nhật hằng `API_BASE` trong `bai8/frontend/index.html` thành `https://<ten-service>.onrender.com/api/v1`.
   - Bật GitHub Pages (branch `main`, root `/`) → truy cập tại `https://duaq1612.github.io/web20261/bai8/frontend/index.html`.
