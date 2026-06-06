import { useState, useEffect } from "react";
import api from "../services/api";

function EditRouteModal({
  route,
  onClose,
  refresh
}) {

  const [form, setForm] =
    useState(route);

  useEffect(() => {
    setForm(route);
  }, [route]);

  const updateRoute = async () => {

    try {

      await api.put(
        "/routes/update",
        form
      );

      alert("Route Updated");

      refresh();

      onClose();

    } catch {

      alert("Update Failed");

    }
  };

  if (!route) return null;

  return (

    <div
      className="modal d-block"
      style={{
        background:
          "rgba(0,0,0,0.5)"
      }}
    >

      <div className="modal-dialog">

        <div className="modal-content">

          <div className="modal-header">

            <h5>
              Edit Route
            </h5>

            <button
              className="btn-close"
              onClick={onClose}
            ></button>

          </div>

          <div className="modal-body">

            <input
              className="form-control mb-2"
              value={
                form.routeName || ""
              }
              onChange={(e) =>
                setForm({
                  ...form,
                  routeName:
                    e.target.value
                })
              }
            />

            <input
              className="form-control mb-2"
              value={
                form.starPoint || ""
              }
              onChange={(e) =>
                setForm({
                  ...form,
                  starPoint:
                    e.target.value
                })
              }
            />

            <input
              className="form-control mb-2"
              value={
                form.endPoint || ""
              }
              onChange={(e) =>
                setForm({
                  ...form,
                  endPoint:
                    e.target.value
                })
              }
            />

            <input
              className="form-control mb-2"
              value={
                form.fare || ""
              }
              onChange={(e) =>
                setForm({
                  ...form,
                  fare:
                    e.target.value
                })
              }
            />

          </div>

          <div className="modal-footer">

            <button
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              className="btn btn-primary"
              onClick={updateRoute}
            >
              Save Changes
            </button>

          </div>

        </div>

      </div>

    </div>

  );
}

export default EditRouteModal;