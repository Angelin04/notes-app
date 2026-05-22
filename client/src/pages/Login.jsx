import { useState } from "react";

import { useNavigate } from "react-router-dom";

import {
    FiEye,
    FiEyeOff
} from "react-icons/fi";

import "../styles/auth.css";

import bgImage from "../assets/notes.jpg";

import api from "../services/api";

const Login = () => {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] =
        useState(false);

    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const res = await api.post(
                "/auth/login",
                formData
            );

            localStorage.setItem(
                "token",
                res.data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(res.data.user)
            );

            if (res.data.user.role === "ADMIN") {

                navigate("/admin");

            } else {

                navigate("/dashboard");

            }

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Login failed"
            );

        }
    };

    return (

        <div
            className="auth-container"
            style={{
                backgroundImage: `
                linear-gradient(
                    rgba(2,6,23,0.78),
                    rgba(2,6,23,0.82)
                ),
                url(${bgImage})
                `
            }}
        >

            <div className="auth-card">

                <div className="auth-header">

                    <h1 className="auth-title">
                        Organize Smarter
                    </h1>

                    <p className="auth-subtitle">
                        Login to continue managing your notes
                    </p>

                </div>

                <form
                    onSubmit={handleSubmit}
                    className="auth-form"
                    autoComplete="off"
                >

                    <input
                        type="text"
                        style={{ display: "none" }}
                        autoComplete="username"
                    />

                    <input
                        type="password"
                        style={{ display: "none" }}
                        autoComplete="current-password"
                    />

                    <input
                        type="text"
                        name="username"
                        placeholder="Username"
                        value={formData.username}
                        onChange={handleChange}
                        className="auth-input"
                        autoComplete="off"
                    />

                    <div className="password-field">

                        <input
                            type={
                                showPassword
                                    ? "text"
                                    : "password"
                            }
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            onChange={handleChange}
                            className="auth-input"
                            autoComplete="off"
                        />

                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() =>
                                setShowPassword(
                                    !showPassword
                                )
                            }
                        >

                            {showPassword ? (

                                <FiEyeOff />

                            ) : (

                                <FiEye />

                            )}

                        </button>

                    </div>

                    <button
                        type="submit"
                        className="auth-button"
                    >
                        Login
                    </button>

                </form>

                <p className="bottom-text">

                    Don’t have an account?

                    <span
                        onClick={() =>
                            navigate("/register")
                        }
                    >
                        Register
                    </span>

                </p>

            </div>

        </div>

    );
};

export default Login;