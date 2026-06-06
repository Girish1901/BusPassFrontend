import { useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  const user =
    JSON.parse(localStorage.getItem("user"));

  return (
    <div className="page page-dashboard">
      <div className="dashboard-shell container">
        <div className="page-header d-flex flex-column flex-md-row justify-content-between align-items-start gap-3">
          <div>
            <span className="status-pill">Welcome back</span>
            <h2 className="mt-3">Hello, {user.name}</h2>
            <p className="page-subtitle">Your route workspace is ready. Manage your bus pass and routes from here.</p>
          </div>
          <div className="profile-meta text-md-end">
            <strong>{user.email}</strong>
            <div className="text-muted">Signed in user</div>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="dashboard-card" onClick={() => navigate("/routes")}> 
              <h4>🚌 My Routes</h4>
              <p className="text-muted mt-2">Add, view, and delete the routes assigned to your account.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="dashboard-card" onClick={() => navigate("/allroutes")}> 
              <h4>🌍 All Routes</h4>
              <p className="text-muted mt-2">Explore all available routes and choose the best one for your ride.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="dashboard-card" onClick={() => navigate("/profile")}> 
              <h4>👤 Profile</h4>
              <p className="text-muted mt-2">Edit your profile details and keep your contact information up to date.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;