const express = require("express");
const cors = require("cors");
const { PORT } = require("./config/env");
const { initDatabase } = require("./db/database");

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));

initDatabase()
  .then(() => {
    app.listen(PORT, () => console.log(`KingGame-Server running at http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("Failed to connect Supabase:", err);
    process.exit(1);
  });
  
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "KingGame-Server" });
});

// TODO: Tự code và gắn các route ở đây sau khi hoàn thiện db, models, services, controllers:
// app.use("/api/auth", require("./routes/authRoutes"));
// app.use("/api/player", require("./routes/playerRoutes"));

app.listen(PORT, () => {
  console.log(`KingGame-Server running at http://localhost:${PORT}`);
});
