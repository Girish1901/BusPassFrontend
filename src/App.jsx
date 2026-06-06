import "./App.css";

import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import RoutesPage from "./pages/Routes";
import Profile from "./pages/Profile";
import AllRoutes from "./pages/AllRoutes";
import RouteDetails from "./pages/RouteDetails";

function Layout() {

  const location = useLocation();

  const hideNavbar =
    location.pathname === "/" ||
    location.pathname === "/register";

  return (
    <>

      {!hideNavbar && <Navbar />}

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/routes"
          element={<RoutesPage />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

        <Route
          path="/allroutes"
          element={<AllRoutes />}
        />

        <Route
          path="/route/:id"
          element={<RouteDetails />}
        />

      </Routes>

    </>
  );
}

function App() {

  return (

    <BrowserRouter>

      <Layout />

    </BrowserRouter>

  );
}

export default App;