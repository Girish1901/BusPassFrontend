import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function AllRoutes() {
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRoutes();
  }, []);

  const loadRoutes = async () => {
    try {
      const res = await api.get("/routes");
      setRoutes(res.data);
    } catch (error) {
      console.error("Failed to load routes:", error);
      setRoutes([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page page-allroutes">
      <div className="details-shell container p-4">
        <div className="page-header">
          <span className="status-pill">All Routes</span>
          <h2 className="mt-3">Complete route list</h2>
          <p className="page-subtitle">Browse every route inserted into the system.</p>
        </div>

        <div className="card p-4 shadow">
          {loading ? (
            <p>Loading routes...</p>
          ) : routes.length === 0 ? (
            <div className="empty-state">No routes found yet.</div>
          ) : (
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead>
                  <tr>
                    <th>Route Name</th>
                    <th>Start</th>
                    <th>End</th>
                    <th>Fare</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {routes.map((route) => (
                    <tr key={route.routeId || route.id || route._id}>
                      <td>{route.routeName}</td>
                      <td>{route.starPoint}</td>
                      <td>{route.endPoint}</td>
                      <td>{route.fare}</td>
                      <td>
                        <Link
                          to={`/route/${route.routeId || route.id || route._id}`}
                          className="btn btn-primary btn-sm"
                        >
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AllRoutes;