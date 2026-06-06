import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Profile() {

  const navigate = useNavigate();

  const user =
    JSON.parse(localStorage.getItem("user"));

  const [profile,setProfile] =
    useState({});

  useEffect(()=>{
    loadProfile();
  },[]);

  const loadProfile = async() => {

    const res =
      await api.get(
        `/users/user?email=${user.email}`
      );

    setProfile(res.data);
  };

  const updateProfile = async() => {

    await api.put(
      "/users/update",
      profile
    );

    alert("Updated Successfully");
  };

  const deleteAccount = async() => {

    await api.delete(
      `/users/delete/${profile.email}`
    );

    localStorage.clear();

    navigate("/");
  };

  return (
    <div className="page page-profile">
      <div className="profile-shell container p-4">
        <div className="page-header">
          <span className="status-pill">Profile</span>
          <h2 className="mt-3">Your account settings</h2>
          <p className="page-subtitle">Update your profile details below. Email is kept read-only for security.</p>
        </div>

        <div className="card p-4 shadow">
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              className="form-control mb-3"
              value={profile.userName || ""}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  userName: e.target.value
                })
              }
            />

            <label className="form-label">Phone</label>
            <input
              className="form-control mb-3"
              value={profile.phone || ""}
              onChange={(e) =>
                setProfile({
                  ...profile,
                  phone: e.target.value
                })
              }
            />

            <label className="form-label">Email</label>
            <input
              className="form-control mb-3"
              value={profile.email || ""}
              disabled
            />
          </div>

          <div className="d-flex flex-column flex-md-row gap-3">
            <button
              className="btn btn-primary w-100"
              onClick={updateProfile}
            >
              Update
            </button>
            <button
              className="btn btn-danger w-100"
              onClick={deleteAccount}
            >
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;