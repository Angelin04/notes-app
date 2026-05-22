import { useEffect, useState } from "react";

import {
    useNavigate
} from "react-router-dom";

import {
    FiEye,
    FiEyeOff
} from "react-icons/fi";

import api from "../services/api";

import "../styles/auth.css";

const Register = () => {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] =
        useState(false);

    const initialFormData = {
        username: "",
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        address: "",
        password: "",
        role: "USER"
    };

    const [formData, setFormData] = useState(initialFormData);

    useEffect(() => {

        setFormData(initialFormData);

    }, []);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await api.post(
                "/auth/register",
                formData
            );

            alert("Account created successfully");

            setFormData(initialFormData);

            navigate("/");

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Registration failed"
            );

        }
    };

    return (

        <div className="auth-container">

            <div className="register-card">

                <div className="register-left">

                    <div className="register-left-content">

                        <h1>
                            Organize
                            <br />
                            Your Ideas
                        </h1>

                        <p>
                            A clean and secure workspace
                            to manage notes, tasks and
                            productivity with ease.
                        </p>

                    </div>

                    <div className="feature-box">

                        <div className="feature-item">
                            ✨ Modern dashboard experience
                        </div>

                        <div className="feature-item">
                            🔒 Secure JWT authentication
                        </div>

                        <div className="feature-item">
                            ⚡ Fast and smooth note access
                        </div>

                    </div>

                </div>

                <form
                    onSubmit={handleSubmit}
                    className="register-form"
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

                    <h2>
                        Create Account
                    </h2>

                    <p className="register-subtext">
                        Create your account to continue
                    </p>

                    <div className="grid-2">

                        <input
                            type="text"
                            name="firstName"
                            placeholder="First Name"
                            value={formData.firstName}
                            onChange={handleChange}
                            className="auth-input"
                            autoComplete="off"
                        />

                        <input
                            type="text"
                            name="lastName"
                            placeholder="Last Name"
                            value={formData.lastName}
                            onChange={handleChange}
                            className="auth-input"
                            autoComplete="off"
                        />

                    </div>

                    <input
                        type="text"
                        name="username"
                        placeholder="Username"
                        value={formData.username}
                        onChange={handleChange}
                        className="auth-input"
                        autoComplete="new-username"
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        className="auth-input"
                        autoComplete="off"
                    />

                    <input
                        type="text"
                        name="phone"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                        className="auth-input"
                        autoComplete="off"
                    />

                    <input
                        type="text"
                        name="address"
                        placeholder="Address"
                        value={formData.address}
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

                    <select
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        className="auth-input role-select"
                    >

                        <option value="USER">
                            User
                        </option>

                        <option value="ADMIN">
                            Admin
                        </option>

                    </select>

                    <button
                        type="submit"
                        className="auth-button"
                    >
                        Create Account
                    </button>

                    <p className="bottom-text">

                        Already have an account?

                        <span
                            onClick={() => {

                                setFormData(initialFormData);

                                navigate("/");

                            }}
                        >
                            Login
                        </span>

                    </p>

                </form>

            </div>

        </div>

    );
};

export default Register;