const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    addSession,
    getSessions,
    getSessionsByEmail,
    updateSession,
    deleteSession,
    toggleStatus
} = require("../controllers/sessionController");

router.use(authMiddleware);

router.post("/", addSession);
router.get("/", getSessions);
router.put("/:id", updateSession);
router.delete("/:id",deleteSession);
router.patch("/:id/status", toggleStatus);
router.get("/by-email", getSessionsByEmail);

module.exports = router;