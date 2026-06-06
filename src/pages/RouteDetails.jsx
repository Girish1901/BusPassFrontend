import { useEffect,useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

function RouteDetails() {

  const { id } = useParams();

  const [route,setRoute] =
    useState({});

  useEffect(()=>{
    loadRoute();
  },[]);

  const loadRoute = async() => {

    const res =
      await api.get(
        `/routes/${id}`
      );

    setRoute(res.data);
  };

  return (
    <div className="page page-details">
      <div className="details-shell container p-4">
        <div className="page-header">
          <span className="status-pill">Route Details</span>
          <h2 className="mt-3">Route information</h2>
          <p className="page-subtitle">Review the selected route and fare details below.</p>
        </div>

        <div className="card shadow p-4">
          <div className="details-grid">
            <div>
              <p className="text-muted">Route ID</p>
              <p><strong>{route.routeId}</strong></p>
            </div>
            <div>
              <p className="text-muted">Route Name</p>
              <p><strong>{route.routeName}</strong></p>
            </div>
            <div>
              <p className="text-muted">From</p>
              <p><strong>{route.starPoint}</strong></p>
            </div>
            <div>
              <p className="text-muted">To</p>
              <p><strong>{route.endPoint}</strong></p>
            </div>
            <div>
              <p className="text-muted">Fare</p>
              <p><strong>{route.fare}</strong></p>
            </div>
          </div>
        </div>
      </div>
    </div>

  );
}

export default RouteDetails;