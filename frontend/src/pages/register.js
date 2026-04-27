import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const register = async () => {
        try {
            await axios.post("http://localhost:3000/api/auth/register", {
                name,
                email,
                password,
            });

            alert("Registered! Please login");
            navigate("/");
        } catch (err) {
            setError(err.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div style={{ padding: 20 }}>
            <h2>Register</h2>

            {error && (
                <p style={{ color: "red", background: "#ffe0e0", padding: 10 }}>
                    {error}
                </p>
            )}

            <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
            <br />

            <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
            <br />

            <input
                placeholder="Password"
                type="password"
                onChange={(e) => setPassword(e.target.value)}
            />
            <br />

            <button onClick={register}>Register</button>

            <p>
                Already have account? <Link to="/">Login</Link>
            </p>
        </div>
    );
}

export default Register;