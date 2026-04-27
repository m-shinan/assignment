const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const sequelize = require("../config/db");

// REGISTER
exports.register = async (req, res) => {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    await sequelize.query(
        "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
        {
            replacements: [name, email, hashedPassword],
        }
    );

    res.json({ message: "User registered" });
};

// LOGIN
exports.login = async (req, res) => {
    const { email, password } = req.body;

    const [users] = await sequelize.query(
        "SELECT * FROM users WHERE email = ?",
        {
            replacements: [email],
        }
    );

    if (users.length === 0) {
        return res.status(400).json({ message: "User not found" });
    }

    const user = users[0];

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        return res.status(400).json({ message: "Wrong password" });
    }

    const token = jwt.sign(
    { userId: user.id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
);

    res.json({ token });
};