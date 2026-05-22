import Sidebar from "../components/Sidebar";

import StatsCards from "../components/StatsCards";

import UsersTable from "../components/UsersTable";

import "../styles/admin.css";

const AdminDashboard = () => {

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    return (

        <div className="admin-layout">

            <Sidebar />

            <div className="admin-main">

                <div className="admin-navbar">

                    <div>

                        <h1>
                            Admin Dashboard
                        </h1>

                        <p>
                            Welcome back,
                            {" "}
                            {user?.firstName}
                        </p>

                    </div>

                </div>

                <UsersTable />

            </div>

        </div>

    );
};

export default AdminDashboard;