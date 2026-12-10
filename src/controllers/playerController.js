const playerService = require("../services/playerService");

async function getSave(req, res) {
  try {
    const data = await playerService.getSave(req.user.id);
    res.json(data || { saveData: null });
  } catch {
    res.status(500).json({ message: "Lỗi tải dữ liệu" });
  }
}

async function saveProgress(req, res) {
  try {
    const result = await playerService.upsertSave(
      req.user.id,
      req.body.saveData,
    );
    res.json(result);
  } catch {
    res.status(500).json({ message: "Lỗi lưu dữ liệu" });
  }
}

module.exports = { getSave, saveProgress };
