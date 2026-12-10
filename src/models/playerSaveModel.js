const { pool } = require("../db/database");

async function findByUserId(userId) {
  const res = await pool.query(
    "SELECT user_id, save_data, updated_at FROM player_saves WHERE user_id = $1",
    [userId],
  );
  return res.rows[0] || null;
}

async function upsertByUserId(userId, saveData) {
  const res = await pool.query(
    `INSERT INTO player_saves (user_id, save_data, updated_at)
     VALUES ($1, $2::jsonb, NOW())
     ON CONFLICT (user_id) DO UPDATE SET
       save_data = EXCLUDED.save_data,
       updated_at = NOW()
     RETURNING updated_at`,
    [userId, JSON.stringify(saveData || {})],
  );
  return res.rows[0];
}

module.exports = { findByUserId, upsertByUserId };
