import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getSpecializations } from "../services/api";

const ViewSpecializations = () => {
  const navigate = useNavigate();
  const [specializations, setSpecializations] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadSpecializations = async () => {
      try {
        const response = await getSpecializations();
        setSpecializations(response.data?.data || []);
      } catch (err) {
        setError(err?.response?.data?.message || "Failed to load specializations");
      }
    };

    loadSpecializations();
  }, []);

  return (
    <div className="container">
      <h2 className="text-center mb-4">View Specializations</h2>
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="table-responsive">
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>Specialization Code</th>
              <th>Specialization Name</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {specializations.length === 0 ? (
              <tr>
                <td colSpan="3" className="text-center">
                  No specializations found
                </td>
              </tr>
            ) : (
              specializations.map((item) => (
                <tr key={item.specializationCode}>
                  <td>{item.specializationCode}</td>
                  <td>{item.specializationName}</td>
                  <td>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() =>
                        navigate(`/specializations/${item.specializationCode}/doctors`)
                      }
                    >
                      View Doctors
                    </button>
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

export default ViewSpecializations;