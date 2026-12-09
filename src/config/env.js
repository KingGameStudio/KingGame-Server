require("dotenv").config();

module.exports = {
  PORT: Number(process.env.PORT || 3000),
  JWT_SECRET: process.env.JWT_SECRET || "kinggame_dev_secret_change_me",
  DATABASE_URL: process.env.DATABASE_URL || "",
};
