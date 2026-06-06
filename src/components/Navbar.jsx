import {
  Link,
  useNavigate
} from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.clear();

    navigate("/");
  };

  return (

    <nav
      className="navbar navbar-expand-lg navbar-dark bg-dark shadow"
    >

      <div className="container">

        <Link
          className="navbar-brand fw-bold"
          to="/dashboard"
        >
          🚌 BusPass
        </Link>

        <div
          className="navbar-nav ms-auto"
        >

          <Link
            className="nav-link"
            to="/dashboard"
          >
            Dashboard
          </Link>

          <Link
            className="nav-link"
            to="/routes"
          >
            My Routes
          </Link>

          <Link
            className="nav-link"
            to="/allroutes"
          >
            All Routes
          </Link>

          <Link
            className="nav-link"
            to="/profile"
          >
            Profile
          </Link>

          <button
            className="btn btn-outline-light ms-3"
            onClick={logout}
          >
            Logout
          </button>

        </div>

      </div>

    </nav>

  );
}

export default Navbar;