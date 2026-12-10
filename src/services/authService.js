const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");
const playerSaveModel = require("../models/playerSaveModel");
const { JWT_SECRET } = require("../config/env");

async function register(username, password) {
  const clearUser = String(username || "").trim();
  if (clearUser.length < 3 || String(password || "").length < 4) {
    throw {
      status: 400,
      message: "Ten nhieu hon 3 ki tu va mat khau nhieu hon 4 ky tu",
    };
  }

  const exited = await userModel.findByUsername(clearUser);
  if (exited) {
    throw { status: 400, message: "Ten tai khoan da ton tai" };
  }

  const hash = await bcrypt.hash(password, 10);
  const user = await userModel.createUser(clearUser, hash);
  const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, {
    expiresIn: "7d",
  });
  return { token, user: { id: user.id, username: user.username }, saveData: null };
}

async function login(username, password) {
  const cleanUser = String(username || "").trim();
  const user = await userModel.findByUsername(cleanUser);
  if (
    !user ||
    !(await bcrypt.compare(String(password || ""), user.password_hash))
  ) {
    throw { status: 401, message: "Sai tài khoản hoặc mật khẩu" };
  }
  const saveRow = await playerSaveModel.findByUserId(user.id);
  const saveData = saveRow ? saveRow.save_data : null;
  const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, {
    expiresIn: "7d",
  });
  return { token, user: { id: user.id, username: user.username }, saveData };
}
module.exports = { register, login };
