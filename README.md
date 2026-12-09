# KingGame-Server

Backend API cho game **KingGame (Action RPG 2D - Godot 4)**.

## Cấu trúc thư mục
```text
KingGame-Server/
├── .env.example          # Biến môi trường mẫu (PORT, JWT_SECRET, DB_PATH)
├── .gitignore
├── package.json
└── src/
    ├── server.js         # Điểm khởi chạy server Express (bạn tự code)
    ├── config/           # Cấu hình env, hằng số
    ├── db/               # Kết nối SQLite & khởi tạo bảng (users, saves)
    ├── middlewares/      # Xác thực JWT token (authMiddleware)
    ├── services/         # Logic xử lý DB (authService, playerService)
    ├── controllers/      # Nhận req/res (authController, playerController)
    └── routes/           # Định nghĩa route (/api/auth, /api/player)
```

## Cài đặt thư viện gợi ý
```bash
npm install express cors dotenv bcryptjs jsonwebtoken
```
*(Node.js v24 đã có sẵn `node:sqlite`, không cần cài thêm thư viện native SQLite).*
