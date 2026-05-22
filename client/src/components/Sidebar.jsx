import {
    FiGrid,
    FiFileText,
    FiLogOut
} from "react-icons/fi";

import {
    useNavigate,
    useLocation
} from "react-router-dom";

const Sidebar = () => {

    const navigate = useNavigate();

    const location = useLocation();

    const logout = () => {

        localStorage.clear();

        navigate("/");

    };

    return (

        <div className="sidebar">

            <div>

                <h2 className="logo">
                    Notes App
                </h2>

                <div className="sidebar-links">

                    <div
                        className={
                            location.pathname === "/admin"
                                ? "sidebar-item active"
                                : "sidebar-item"
                        }
                        onClick={() =>
                            navigate("/admin")
                        }
                    >

                        <FiGrid />

                        Dashboard

                    </div>

                    <div
                        className={
                            location.pathname === "/admin/notes"
                                ? "sidebar-item active"
                                : "sidebar-item"
                        }
                        onClick={() =>
                            navigate("/admin/notes")
                        }
                    >

                        <FiFileText />

                        My Notes

                    </div>

                </div>

            </div>

            <button
                className="logout-sidebar"
                onClick={logout}
            >

                <FiLogOut />

                Logout

            </button>

        </div>

    );
};

export default Sidebar;