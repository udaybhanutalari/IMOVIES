
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  Film,
  Ticket,
  CheckCircle,
  XCircle,
  RefreshCw,
  LogOut
} from "lucide-react";

function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStats = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("imoviesToken");

      const response = await fetch(
        "http://localhost:5000/api/admin/stats",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load statistics");
      }

      setStats(result.data);

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("imoviesToken");
    localStorage.removeItem("imoviesUser");
    navigate("/login");
  };

  const cards = [
    {
      title: "Total Users",
      value: stats?.totalUsers,
      icon: Users,
      color: "#3498db"
    },
    {
      title: "Total Movies",
      value: stats?.totalMovies,
      icon: Film,
      color: "#a855f7"
    },
    {
      title: "Total Bookings",
      value: stats?.totalBookings,
      icon: Ticket,
      color: "#f59e0b"
    },
    {
      title: "Confirmed Bookings",
      value: stats?.confirmedBookings,
      icon: CheckCircle,
      color: "#22c55e"
    },
    {
      title: "Cancelled Bookings",
      value: stats?.cancelledBookings,
      icon: XCircle,
      color: "#ef4444"
    }
  ];

  return (
    <div className="admin-dashboard">

      <div className="admin-header">
        <div>
          <h1>iMOVIES Admin</h1>
          <p>Dashboard Overview</p>
        </div>

        <div className="admin-header-actions">

          <button onClick={() => navigate("/admin/movies")}>
            <Film size={16} />
            Manage Movies
          </button>

          <button onClick={fetchStats}>
            <RefreshCw size={16} />
            Refresh
          </button>

          <button onClick={handleLogout}>
            <LogOut size={16} />
            Logout
          </button>

        </div>
      </div>

      <div className="admin-welcome">
        <h2>Welcome, Admin!</h2>
        <p>Manage and monitor your movie booking platform.</p>
      </div>

      {loading ? (
        <p className="admin-message">Loading dashboard...</p>
      ) : error ? (
        <p className="admin-error">{error}</p>
      ) : (
        <div className="admin-stats-grid">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <div className="admin-stat-card" key={card.title}>
                <div
                  className="admin-stat-icon"
                  style={{ color: card.color }}
                >
                  <Icon size={28} />
                </div>

                <div>
                  <p>{card.title}</p>
                  <h2>{card.value}</h2>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}

export default AdminDashboard;
