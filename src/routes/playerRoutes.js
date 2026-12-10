const router = require("express").Router();
const authMiddleware = require("../middlewares/authMiddleware");
const playerController = require("../controllers/playerController");

router.get("/save", authMiddleware, playerController.getSave);
router.post("/save", authMiddleware, playerController.saveProgress);

module.exports = router;
