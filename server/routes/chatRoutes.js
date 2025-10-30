const express = require("express");
const chatController = require("../controllers/chatController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/get-contacts", authMiddleware,chatController.getContacts);

module.exports = router;
