const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const notesController = require("../controllers/notesController");

router.post("/", auth, notesController.createNote);
router.get("/", auth, notesController.getNotes);
router.delete("/:id", auth, notesController.deleteNote);
router.put("/:id", auth, notesController.updateNote);

module.exports = router;