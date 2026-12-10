const playerSaveModel = require("../models/playerSaveModel");

async function getSave(userId) {
  const row = await playerSaveModel.findByUserId(userId);
  if (!row) return null;
  return { saveData: row.save_data, updatedAt: row.updated_at };
}

async function upsertSave(userId, saveData) {
  const row = await playerSaveModel.upsertByUserId(userId, saveData);
  return { ok: true, updatedAt: row.updated_at };
}

module.exports = { getSave, upsertSave };
