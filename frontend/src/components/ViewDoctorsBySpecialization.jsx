import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getDoctorsBySpecialization } from "../services/api";

const ViewDoctorsBySpecialization = () => {
  const { code } = useParams();
  const [doctors, setDoctors] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDoctors = async () => {
      try {
        const response = await getDoctorsBySpecialization(code);
        setDoctors(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        setError(err?.response?.data?.message || "Failed to load doctors");
      }
    };

    loadDoctors();
  }, [code]);

  return (
    <div className="container">
      <h2 className="text-center mb-4">Doctors for Specialization: {code}</h2>
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="table-responsive">
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>Doctor ID</th>
              <th>Doctor Name</th>
            </tr>
          </thead>
          <tbody>
            {doctors.length === 0 ? (
              <tr>
                <td colSpan="2" className="text-center">
                  No doctors found
                </td>
              </tr>
            ) : (
              doctors.map((doctor) => (
                <tr key={doctor.doctorId}>
                  <td>{doctor.doctorId}</td>
                  <td>{doctor.doctorName}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewDoctorsBySpecialization;