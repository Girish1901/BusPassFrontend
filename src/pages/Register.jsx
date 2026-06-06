import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Register() {

  const navigate = useNavigate();

  const [form,setForm] = useState({
    name:"",
    email:"",
    password:"",
    phno:""
  });

  const register = async () => {

    try {

      await api.post("/auth/register",form);

      alert("Registration Successful");

      navigate("/");

    } catch {

      alert("Registration Failed");

    }
  };

  return (
    <div className="page page-auth">
      <div className="register-panel">
        <div className="register-header text-start">
          <span className="brand">BusPass</span>
          <p className="register-subtitle">
            Create your account and start adding routes with a beautiful dashboard.
          </p>
        </div>

        <div className="mb-3">
          <input
            className="form-control mb-3"
            placeholder="Name"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            className="form-control mb-3"
            placeholder="Email"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Password"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <input
            className="form-control mb-3"
            placeholder="Phone"
            onChange={(e) => setForm({ ...form, phno: e.target.value })}
          />

          <button className="btn btn-success w-100" onClick={register}>
            Register
          </button>
        </div>

        <p className="auth-footer">
          Already have an account? <span className="action-link" onClick={() => navigate("/")}>Login here</span>
        </p>
      </div>
    </div>
  );
}

export default Register;