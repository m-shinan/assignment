const express = require("express");
const cors = require("cors");
require("./config/db");
const authRoutes = require("./routes/auth");
const notesRoutes = require("./routes/notes");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRoutes);

app.get("/", (req, res) => {
    res.send("API Running");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});