import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getTodaySurgeries } from "../services/api";

const ViewTodaySurgery = () => {
  const navigate = useNavigate();
  const [surgeries, setSurgeries] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadSurgeries = async () => {
      try {
        const response = await getTodaySurgeries();
        setSurgeries(response.data?.data || []);
      } catch (err) {
        setError(err?.response?.data?.message || "Failed to load surgeries");
      }
    };

    loadSurgeries();
  }, []);

  return (
    <div className="container">
      <h2 className="text-center mb-4">View Today&apos;s Surgery</h2>
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="d-flex justify-content-end mb-3">
        <button
          className="btn btn-primary"
          onClick={() => navigate("/add-surgery")}
        >
          Add Surgery
        </button>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>Surgery ID</th>
              <th>Doctor ID</th>
              <th>Surgery Date</th>
              <th>Start Time</th>
              <th>End Time</th>
              <th>Surgery Category</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {surgeries.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center">
                  No surgeries found for today
                </td>
              </tr>
            ) : (
              surgeries.map((surgery) => (
                <tr key={surgery.surgeryId}>
                  <td>{surgery.surgeryId}</td>
                  <td>{surgery.doctorId}</td>
                  <td>{surgery.surgeryDate}</td>
                  <td>{surgery.startTime}</td>
                  <td>{surgery.endTime}</td>
                  <td>{surgery.surgeryCategory}</td>
                  <td>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() =>
                        navigate(`/surgery/${surgery.surgeryId}/edit`, {
                          state: {
                            surgeryId: surgery.surgeryId,
                            doctorId: surgery.doctorId,
                            surgeryDate: surgery.surgeryDate,
                            startTime: surgery.startTime,
                            endTime: surgery.endTime,
                            surgeryCategory: surgery.surgeryCategory
                          }
                        })
                      }
                    >
                      Edit Surgery Time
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

export default ViewTodaySurgery;