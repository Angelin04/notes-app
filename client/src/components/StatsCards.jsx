import {
    FiUsers,
    FiUserCheck,
    FiUserX,
    FiShield
} from "react-icons/fi";

const StatsCards = ({ users }) => {

    const totalUsers = users.length;

    const activeUsers = users.filter(
        (u) => u.isActive
    ).length;

    const disabledUsers = users.filter(
        (u) => !u.isActive
    ).length;

    const admins = users.filter(
        (u) => u.role === "ADMIN"
    ).length;

    const cards = [
        {
            title: "Total Users",
            value: totalUsers,
            icon: <FiUsers />
        },
        {
            title: "Active Users",
            value: activeUsers,
            icon: <FiUserCheck />
        },
        {
            title: "Disabled Users",
            value: disabledUsers,
            icon: <FiUserX />
        },
        {
            title: "Admins",
            value: admins,
            icon: <FiShield />
        }
    ];

    return (

        <div className="stats-grid">

            {cards.map((card, index) => (

                <div
                    key={index}
                    className="stats-card"
                >

                    <div className="stats-top">

                        <div className="stats-icon">
                            {card.icon}
                        </div>

                    </div>

                    <h2>
                        {card.value}
                    </h2>

                    <p>
                        {card.title}
                    </p>

                </div>

            ))}

        </div>

    );
};

export default StatsCards;