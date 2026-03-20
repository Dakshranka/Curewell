import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addDoctor } from "../services/api";

const AddDoctor = () => {
  const navigate = useNavigate();
  const [doctorName, setDoctorName] = useState("");
  const [error, setError] = useState("");
  const [alert, setAlert] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setAlert("");

    if (!doctorName.trim()) {
      setError("Doctor name is required");
      return;
    }

    setError("");

    try {
      await addDoctor({ doctorName: doctorName.trim() });
      setAlert("Doctor successfully added");
      setDoctorName("");
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to add doctor");
    }
  };

  return (
    <div className="container">
      <h2 className="text-center mb-4">Add Doctor</h2>
      <div className="row justify-content-center">
        <div className="col-md-6">
          {alert && <div className="alert alert-success">{alert}</div>}
          <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
            <div className="mb-3">
              <label className="form-label">Doctor Name</label>
              <input
                type="text"
                className={`form-control ${error ? "is-invalid" : ""}`}
                value={doctorName}
                onChange={(e) => setDoctorName(e.target.value)}
                placeholder="Enter doctor name"
              />
              {error && <div className="invalid-feedback">{error}</div>}
            </div>
            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary">
                Add Doctor
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate("/doctors")}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddDoctor;