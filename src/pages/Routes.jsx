import { useEffect,useState } from "react";
import api from "../services/api";

function RoutePage() {

  const [routes,setRoutes] = useState([]);

  const [routeName,setRouteName] = useState("");
  const [starPoint,setStarPoint] = useState("");
  const [endPoint,setEndPoint] = useState("");
  const [fare,setFare] = useState("");

  const user =
    JSON.parse(localStorage.getItem("user"));

  const loadRoutes = async () => {

    const res =
      await api.get(
        `/routes/myroutes/${user.email}`
      );

    setRoutes(res.data);
  };

  useEffect(()=>{
    loadRoutes();
  },[]);

  const addRoute = async () => {

    await api.post(
      `/routes/create?email=${user.email}`,
      {
        routeName,
        starPoint,
        endPoint,
        fare
      }
    );

    loadRoutes();

    setRouteName("");
    setStarPoint("");
    setEndPoint("");
    setFare("");
  };

  const deleteRoute = async(id) => {

    await api.delete(
      `/routes/delete/${id}`
    );

    loadRoutes();
  };

  return (
    <div className="page page-routes">
      <div className="routes-shell container">
        <div className="page-header d-flex flex-column flex-md-row justify-content-between align-items-start gap-3">
          <div>
            <span className="status-pill">Signed in</span>
            <h2 className="mt-3">My Routes</h2>
            <p className="page-subtitle">Add new routes and keep your active route list organized.</p>
          </div>
          <div className="profile-meta text-md-end">
            <strong>{user.name}</strong>
            <div className="text-muted">{user.email}</div>
          </div>
        </div>

        <div className="routes-grid">
          <div className="routes-panel card p-4">
            <div className="mb-3">
              <input
                className="form-control mb-3"
                placeholder="Route Name"
                value={routeName}
                onChange={(e) => setRouteName(e.target.value)}
              />

              <input
                className="form-control mb-3"
                placeholder="Start Point"
                value={starPoint}
                onChange={(e) => setStarPoint(e.target.value)}
              />

              <input
                className="form-control mb-3"
                placeholder="End Point"
                value={endPoint}
                onChange={(e) => setEndPoint(e.target.value)}
              />

              <input
                className="form-control mb-3"
                placeholder="Fare"
                value={fare}
                onChange={(e) => setFare(e.target.value)}
              />

              <button className="btn btn-success w-100" onClick={addRoute}>
                Add Route
              </button>
            </div>
          </div>

          <div className="table-panel card p-4 table-responsive">
            {routes.length === 0 ? (
              <div className="empty-state">No routes found yet. Add a new route to get started.</div>
            ) : (
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Start</th>
                    <th>End</th>
                    <th>Fare</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {routes.map((route) => (
                    <tr key={route.routeId}>
                      <td>{route.routeName}</td>
                      <td>{route.starPoint}</td>
                      <td>{route.endPoint}</td>
                      <td>{route.fare}</td>
                      <td>
                        <button
                          className="btn btn-danger"
                          onClick={() => deleteRoute(route.routeId)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default RoutePage;