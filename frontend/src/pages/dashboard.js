import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
    const [notes, setNotes] = useState([]);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState("");

    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const fetchNotes = async () => {
        try {
            const res = await axios.get("http://localhost:3000/api/notes", {
                headers: { Authorization: `Bearer ${token}` },
            });
            setNotes(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    const addNote = async () => {
        try {
            await axios.post(
                "http://localhost:3000/api/notes",
                { title, content },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            setTitle("");
            setContent("");
            fetchNotes();
        } catch (err) {
            console.log(err);
        }
    };

    const updateNote = async () => {
        try {
            await axios.put(
                `http://localhost:3000/api/notes/${editingId}`,
                { title, content },
                { headers: { Authorization: `Bearer ${token}` } }
            );

            setEditingId(null);
            setTitle("");
            setContent("");
            fetchNotes();
        } catch (err) {
            setError(err.response?.data?.message || "Update failed");
        }
    };

    const deleteNote = async (id) => {
        try {
            await axios.delete(`http://localhost:3000/api/notes/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            fetchNotes();
        } catch (err) {
            setError(err.response?.data?.message || "Delete failed");
        }
    };

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    useEffect(() => {
        if (!token) {
            navigate("/");
        } else {
            fetchNotes();
        }
    }, []);

    return (
        <div style={{ padding: 20 }}>
            <h1>Dashboard</h1>

            <button onClick={logout}>Logout</button>

            {error && (
                <p style={{ color: "red", background: "#ffe0e0", padding: 10 }}>
                    {error}
                </p>
            )}

            {/* FORM SECTION */}
            <h2>{editingId ? "Edit Note" : "Add Note"}</h2>

            <input
                placeholder="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <br />

            <input
                placeholder="Content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
            />
            <br />

            <button onClick={editingId ? updateNote : addNote}>
                {editingId ? "Update Note" : "Add Note"}
            </button>

            {/* ✅ Cancel button */}
            {editingId && (
                <button
                    onClick={() => {
                        setEditingId(null);
                        setTitle("");
                        setContent("");
                    }}
                    style={{ marginLeft: 10 }}
                >
                    Cancel
                </button>
            )}

            <hr />

            {/* NOTES LIST */}
            <h2>My Notes</h2>

            {notes.length === 0 && <p>No notes yet</p>}

            {notes.map((note) => (
                <div
                    key={note.id}
                    style={{
                        border: "1px solid #ccc",
                        padding: 10,
                        marginBottom: 10,
                        borderRadius: 5,
                    }}
                >
                    <h3>{note.title}</h3>
                    <p>{note.content}</p>

                    <button
                        onClick={() => {
                            setEditingId(note.id);
                            setTitle(note.title);
                            setContent(note.content);
                        }}
                    >
                        Edit
                    </button>

                    <button
                        onClick={() => deleteNote(note.id)}
                        style={{ marginLeft: 10 }}
                    >
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}

export default Dashboard;