const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
  logMood,
  getMoodHistory,
  getAverageMoodScore,
} = require("../controllers/moodController");

router.post("/", auth, logMood);
router.get("/history", auth, getMoodHistory);
router.get("/average", auth, getAverageMoodScore);

module.exports = router;