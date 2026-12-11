import { useState } from "react";
import {data, useNavigate} from "react-router-dom";
import { loginUser } from "../services/api";
import "./Login.css";

function Login({ setUser }) {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = await loginUser(formData);

            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            setUser(data.user);
            
            if (data.user.role === "admin") {
                navigate("/admin");
            } else {
                navigate("/");
            }

        } catch (error) {
            setError(
                error.response?.data?.message || "Login failed"
            );
        }
    };

    return (
        <div className="login-container">
            <h1>Welcome Back</h1>

            {error && <p>{error}</p> }

            <form onSubmit={handleSubmit}>
                <input 
                type="email" 
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
                />

                <input type="password" 
                name="password" 
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
                />

                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default Login;