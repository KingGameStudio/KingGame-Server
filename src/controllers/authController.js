const authService = require("../services/authService");

async function register(req, res) {
  try {
    const data = await authService.register(
      req.body.username,
      req.body.password,
    );
    res.status(201).json(data);
  } catch (err) {
    res
      .status(err.status || 500)
      .json({ message: err.message || "Lỗi server" });
  }
}

async function login(req, res) {
  try {
    const data = await authService.login(req.body.username, req.body.password);
    res.json(data);
  } catch (err) {
    res
      .status(err.status || 500)
      .json({ message: err.message || "Lỗi server" });
  }
}

module.exports = { register, login };
