const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config/env");

function autMiddleware(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";

  if (!token) {
    return res.status(401).json({ message: "thieu token dang nhap" });
  }

  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ message: "Token khong hop le hoac het han" });
  }
}

module.exports = autMiddleware;
