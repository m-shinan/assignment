const sequelize = require("../config/db");

// CREATE
exports.createNote = async (req, res) => {
    const { title, content } = req.body;

    await sequelize.query(
        "INSERT INTO notes (title, content, userId) VALUES (?, ?, ?)",
        {
            replacements: [title, content, req.userId],
        }
    );

    res.json({ message: "Note created" });
};

// GET
exports.getNotes = async (req, res) => {
    const [notes] = await sequelize.query(
        "SELECT * FROM notes WHERE userId = ?",
        {
            replacements: [req.userId],
        }
    );

    res.json(notes);
};

// DELETE
exports.deleteNote = async (req, res) => {
    const [result] = await sequelize.query(
        "DELETE FROM notes WHERE id = ? AND userId = ?",
        {
            replacements: [req.params.id, req.userId],
        }
    );

    if (result.affectedRows === 0) {
        return res.status(403).json({ message: "Not authorized" });
    }

    res.json({ message: "Deleted" });
};

// UPDATE
exports.updateNote = async (req, res) => {
    const { title, content } = req.body;

    const [result] = await sequelize.query(
        "UPDATE notes SET title = ?, content = ? WHERE id = ? AND userId = ?",
        {
            replacements: [title, content, req.params.id, req.userId],
        }
    );

    if (result.affectedRows === 0) {
        return res.status(403).json({ message: "Not authorized" });
    }

    res.json({ message: "Updated" });
};