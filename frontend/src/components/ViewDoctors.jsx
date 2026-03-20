import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getDoctors,
  deleteDoctor as deleteDoctorApi,
  assignDoctorSpecialization as assignDoctorSpecializationApi
} from "../services/api";

const ViewDoctors = () => {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [error, setError] = useState("");
  const [alert, setAlert] = useState("");

  const parseDoctors = (payload) => {
    if (Array.isArray(payload)) return payload;
    if (Array.isArray(payload?.data)) return payload.data;
    return [];
  };

  const loadDoctors = async () => {
    try {
      const response = await getDoctors();
      setDoctors(parseDoctors(response.data));
      setError("");
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load doctors");
    }
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  const removeDoctor = async (doctorId) => {
    try {
      await deleteDoctorApi(doctorId);
      setAlert("Doctor deleted successfully");
      await loadDoctors();
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to delete doctor");
    }
  };

  const assignSpecialization = async (doctorId) => {
    const codeInput = window.prompt("Enter specialization code (example: CAR):", "");

    if (!codeInput || !codeInput.trim()) {
      return;
    }

    try {
      await assignDoctorSpecializationApi(doctorId, {
        specializationCode: codeInput.trim().toUpperCase()
      });
      setAlert("Specialization assigned successfully");
      setError("");
      await loadDoctors();
    } catch (err) {
      setError(
        err?.response?.data?.message || "Failed to assign specialization"
      );
    }
  };

  return (
    <div className="container">
      <h2 className="text-center mb-4">View Doctors</h2>
      {alert && <div className="alert alert-success">{alert}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="table-responsive">
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>Doctor ID</th>
              <th>Doctor Name</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {doctors.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-center">
                  No doctors found
                </td>
              </tr>
            ) : (
              doctors.map((doctor) => (
                <tr key={doctor.doctorId}>
                  <td>{doctor.doctorId}</td>
                  <td>{doctor.doctorName}</td>
                  <td>
                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() =>
                          navigate(`/doctors/${doctor.doctorId}/edit`, {
                            state: { doctor }
                          })
                        }
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-success"
                        onClick={() => assignSpecialization(doctor.doctorId)}
                      >
                        Assign Spec
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => removeDoctor(doctor.doctorId)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewDoctors;