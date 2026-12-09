# KingGame-Server

Backend API cho game **KingGame (Action RPG 2D - Godot 4)** sử dụng **Node.js + Express + PostgreSQL (`pg`)**.

## Cấu trúc thư mục
```text
KingGame-Server/
├── .env.example          # Biến môi trường mẫu (PORT, JWT_SECRET, DATABASE_URL)
├── .gitignore
├── package.json
└── src/
    ├── server.js         # Điểm khởi chạy server Express
    ├── config/           # Cấu hình env, hằng số
    ├── db/               # Kết nối PostgreSQL & khởi tạo bảng (users, player_saves)
    ├── models/           # Truy vấn SQL theo từng bảng (userModel, playerSaveModel)
    ├── middlewares/      # Xác thực JWT token (authMiddleware)
    ├── services/         # Logic nghiệp vụ (authService, playerService)
    ├── controllers/      # Nhận req/res (authController, playerController)
    └── routes/           # Định tuyến (/api/auth, /api/player)
```

## Cài đặt thư viện
```bash
npm install express cors dotenv bcryptjs jsonwebtoken pg
```
