import {
    useEffect,
    useState
} from "react";

import {
    FiEdit2,
    FiUserX,
    FiUserCheck,
    FiX
} from "react-icons/fi";

import api from "../services/api";

import StatsCards from "./StatsCards";

const UsersTable = () => {

    const [users, setUsers] = useState([]);

    const [showModal, setShowModal] = useState(false);

    const [editingUser, setEditingUser] = useState(null);

    const initialFormData = {
        firstName: "",
        lastName: "",
        email: "",
        username: "",
        password: "",
        role: "USER"
    };

    const [formData, setFormData] = useState(
        initialFormData
    );

    const fetchUsers = async () => {

        try {

            const res = await api.get("/users");

            setUsers(res.data);

        } catch (error) {

            console.log(error);

        }
    };

    useEffect(() => {

        fetchUsers();

    }, []);

    const openCreateModal = () => {

        setEditingUser(null);

        setFormData(initialFormData);

        setShowModal(true);
    };

    const editUser = (user) => {

        setEditingUser(user);

        setFormData({
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            username: user.username || "",
            password: "",
            role: user.role
        });

        setShowModal(true);
    };

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const saveUser = async (e) => {

        e.preventDefault();

        try {

            if (editingUser) {

                await api.put(
                    `/users/${editingUser.id}`,
                    formData
                );

            } else {

                await api.post(
                    "/users",
                    formData
                );

            }

            setShowModal(false);

            setFormData(initialFormData);

            fetchUsers();

        } catch (error) {

            console.log(error);

        }
    };

    const toggleStatus = async (
        id,
        isActive
    ) => {

        try {

            await api.patch(
                `/users/${id}/status`,
                {
                    isActive: !isActive
                }
            );

            fetchUsers();

        } catch (error) {

            console.log(error);

        }
    };

    return (

        <>

            <StatsCards users={users} />

            <div className="users-section">

                <div className="table-header">

                    <div>

                        <h2>
                            User Management
                        </h2>

                        <p>
                            Manage system users
                        </p>

                    </div>

                    <button
                        className="add-user-btn"
                        onClick={openCreateModal}
                    >

                        + Add User

                    </button>

                </div>

                <div className="table-wrapper">

                    <table className="users-table">

                        <thead>

                            <tr>

                                <th>Name</th>

                                <th>Email</th>

                                <th>Role</th>

                                <th>Status</th>

                                <th>Actions</th>

                            </tr>

                        </thead>

                        <tbody>

                            {users.map((user) => (

                                <tr key={user.id}>

                                    <td>

                                        <div className="user-cell">

                                            <div className="avatar">

                                                {user.firstName?.charAt(0)}

                                            </div>

                                            <div>

                                                <h4>

                                                    {user.firstName}
                                                    {" "}
                                                    {user.lastName}

                                                </h4>

                                            </div>

                                        </div>

                                    </td>

                                    <td>
                                        {user.email}
                                    </td>

                                    <td>

                                        <span
                                            className={
                                                user.role === "ADMIN"
                                                    ? "role-admin"
                                                    : "role-user"
                                            }
                                        >

                                            {user.role}

                                        </span>

                                    </td>

                                    <td>

                                        <span
                                            className={
                                                user.isActive
                                                    ? "active-status"
                                                    : "inactive-status"
                                            }
                                        >

                                            {user.isActive
                                                ? "Active"
                                                : "Disabled"}

                                        </span>

                                    </td>

                                    <td>

                                        <div className="action-buttons">

                                            <button
                                                className="edit-action"
                                                onClick={() =>
                                                    editUser(user)
                                                }
                                            >

                                                <FiEdit2 />

                                            </button>

                                            {user.role === "ADMIN" ? (

                                                <div className="tooltip-wrapper">


                                                <button
                                                    className="disabled-admin-btn"
                                                    title="Admins cannot be disabled"
                                                >

                                                    <FiUserX />

                                                    <span className="custom-tooltip">

                                                        Admins cannot be disabled

                                                    </span>

                                                </button>
                                            </div>

                                            ) : (

                                                user.isActive ? (

                                                    <button
                                                        className="disable-action"
                                                        onClick={() =>
                                                            toggleStatus(
                                                                user.id,
                                                                user.isActive
                                                            )
                                                        }
                                                    >

                                                        <FiUserX />

                                                    </button>

                                                ) : (

                                                    <button
                                                        className="enable-action"
                                                        onClick={() =>
                                                            toggleStatus(
                                                                user.id,
                                                                user.isActive
                                                            )
                                                        }
                                                    >

                                                        <FiUserCheck />

                                                    </button>

                                                )

                                            )}

                                        </div>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            </div>

            {showModal && (

                <div className="modal-overlay">

                    <div className="user-modal">

                        <div className="modal-top">

                            <h2>

                                {editingUser
                                    ? "Edit User"
                                    : "Create User"}

                            </h2>

                            <button
                                className="close-modal-btn"
                                onClick={() => {

                                    setShowModal(false);

                                    setEditingUser(null);

                                    setFormData(initialFormData);

                                }}
                            >

                                <FiX />

                            </button>

                        </div>

                        <form
                            onSubmit={saveUser}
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

                            <div className="grid-2">

                                <input
                                    type="text"
                                    name="firstName"
                                    placeholder="First Name"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    autoComplete="off"
                                />

                                <input
                                    type="text"
                                    name="lastName"
                                    placeholder="Last Name"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    autoComplete="off"
                                />

                            </div>

                            <input
                                type="text"
                                name="username"
                                placeholder="Username"
                                value={formData.username}
                                onChange={handleChange}
                                autoComplete="new-username"
                            />

                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={handleChange}
                                autoComplete="off"
                            />

                            {!editingUser && (

                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    autoComplete="new-password"
                                />

                            )}

                            <select
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                            >

                                <option value="USER">
                                    USER
                                </option>

                                <option value="ADMIN">
                                    ADMIN
                                </option>

                            </select>

                            <button
                                type="submit"
                                className="save-user-btn"
                            >

                                {editingUser
                                    ? "Update User"
                                    : "Create User"}

                            </button>

                        </form>

                    </div>

                </div>

            )}

        </>

    );
};

export default UsersTable;