import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function Login() {

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const navigate = useNavigate();

  const login = async () => {

    try {

      const res = await api.post("/auth/login",{
        email,
        password
      });

      localStorage.setItem(
        "user",
        JSON.stringify(res.data)
      );

      navigate("/dashboard");

    } catch {

      alert("Invalid Credentials");

    }
  };

  return (
    <div className="page page-auth">
      <div className="auth-panel">
        <div className="auth-header text-start">
          <span className="brand">BusPass</span>
          <p className="auth-subtitle">
            Sign in to manage your routes and keep your bus pass details ready.
          </p>
        </div>

        <div className="mb-3">
          <input
            className="form-control mb-3"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn btn-primary w-100" onClick={login}>
            Login
          </button>
        </div>

        <p className="auth-footer">
          New here? <Link className="action-link" to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;