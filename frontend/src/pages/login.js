import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(""); // ✅ error state

    const navigate = useNavigate();

    const login = async () => {
        try {
            const res = await axios.post("http://localhost:3000/api/auth/login", {
                email,
                password,
            });

            localStorage.setItem("token", res.data.token);
            navigate("/dashboard");
        } catch (err) {
            // ✅ handle error safely
            setError(err.response?.data?.message || "Login failed");
        }
    };

    return (
        <div style={{ padding: 20 }}>
            <h2>Login</h2>

            {/* ✅ Toast */}
            {error && (
                <p style={{ color: "red", background: "#ffe0e0", padding: 10 }}>
                    {error}
                </p>
            )}

            <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
            <br />

            <input
                placeholder="Password"
                type="password"
                onChange={(e) => setPassword(e.target.value)}
            />
            <br />

            <button onClick={login}>Login</button>

            <p>
                No account? <Link to="/register">Register</Link>
            </p>
        </div>
    );
}

export default Login;