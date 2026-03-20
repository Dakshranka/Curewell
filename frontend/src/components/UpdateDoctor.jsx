import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getDoctors, updateDoctor as updateDoctorApi } from "../services/api";

const UpdateDoctor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [doctorName, setDoctorName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [alert, setAlert] = useState("");

  useEffect(() => {
    const doctorFromState = location.state?.doctor;

    if (doctorFromState?.doctorId && String(doctorFromState.doctorId) === id) {
      setDoctorName(doctorFromState.doctorName || "");
      setLoading(false);
      return;
    }

    const loadDoctor = async () => {
      try {
        const response = await getDoctors();
        const doctors = Array.isArray(response?.data?.data)
          ? response.data.data
          : Array.isArray(response?.data)
            ? response.data
            : [];

        const selectedDoctor = doctors.find(
          (doctor) => String(doctor.doctorId) === id
        );

        if (!selectedDoctor) {
          setError("Doctor not found");
          setLoading(false);
          return;
        }

        setDoctorName(selectedDoctor.doctorName || "");
        setError("");
      } catch (err) {
        setError(err?.response?.data?.message || "Failed to load doctor");
      } finally {
        setLoading(false);
      }
    };

    loadDoctor();
  }, [id, location.state]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setAlert("");

    if (!doctorName.trim()) {
      setError("Doctor name is required");
      return;
    }

    try {
      await updateDoctorApi(id, { doctorName: doctorName.trim() });
      setError("");
      setAlert("Doctor updated successfully");
      setTimeout(() => {
        navigate("/");
      }, 800);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to update doctor");
    }
  };

  if (loading) {
    return (
      <div className="container">
        <h2 className="text-center mb-4">Update Doctor</h2>
        <div className="alert alert-info">Loading doctor details...</div>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 className="text-center mb-4">Update Doctor</h2>
      <div className="row justify-content-center">
        <div className="col-md-6">
          {alert && <div className="alert alert-success">{alert}</div>}
          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
            <div className="mb-3">
              <label className="form-label">Doctor Name</label>
              <input
                type="text"
                className="form-control"
                value={doctorName}
                onChange={(e) => setDoctorName(e.target.value)}
                placeholder="Enter doctor name"
              />
            </div>

            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary">
                Update Doctor
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate("/")}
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

export default UpdateDoctor;