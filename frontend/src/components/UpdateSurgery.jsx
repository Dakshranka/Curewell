import React, { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  getDoctorsBySpecialization,
  getSpecializations,
  updateSurgery
} from "../services/api";

const toMinutes = (timeValue) => {
  const match = String(timeValue || "").match(/^([01]\d|2[0-3]):([0-5]\d)(:([0-5]\d))?$/);
  if (!match) return NaN;
  return Number(match[1]) * 60 + Number(match[2]);
};

const UpdateSurgery = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [doctorId, setDoctorId] = useState(String(location.state?.doctorId || ""));
  const [surgeryDate, setSurgeryDate] = useState(location.state?.surgeryDate || "");
  const [surgeryCategory, setSurgeryCategory] = useState(
    location.state?.surgeryCategory || ""
  );
  const [startTime, setStartTime] = useState(location.state?.startTime || "");
  const [endTime, setEndTime] = useState(location.state?.endTime || "");
  const [specializations, setSpecializations] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loadingDoctors, setLoadingDoctors] = useState(false);
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState("");

  React.useEffect(() => {
    const loadOptions = async () => {
      try {
        const spResponse = await getSpecializations();
        setSpecializations(spResponse.data?.data || []);

        const initialCategory = String(location.state?.surgeryCategory || "")
          .trim()
          .toUpperCase();

        if (initialCategory) {
          const doctorResponse = await getDoctorsBySpecialization(initialCategory);
          setDoctors(Array.isArray(doctorResponse.data) ? doctorResponse.data : []);
          setSurgeryCategory(initialCategory);
        }
      } catch (err) {
        setErrors({
          api: err?.response?.data?.message || "Failed to load surgery options"
        });
      }
    };

    loadOptions();
  }, [location.state?.surgeryCategory]);

  const handleCategoryChange = async (event) => {
    const selectedCategory = event.target.value;
    setSurgeryCategory(selectedCategory);
    setDoctorId("");
    setDoctors([]);

    if (!selectedCategory) {
      return;
    }

    try {
      setLoadingDoctors(true);
      const doctorResponse = await getDoctorsBySpecialization(selectedCategory);
      setDoctors(Array.isArray(doctorResponse.data) ? doctorResponse.data : []);
    } catch (err) {
      setErrors({
        api:
          err?.response?.data?.message ||
          "Failed to load doctors for selected category"
      });
    } finally {
      setLoadingDoctors(false);
    }
  };

  const validate = () => {
    const formErrors = {};

    if (!String(doctorId).trim()) {
      formErrors.doctorId = "Doctor is required";
    }

    if (!surgeryDate) {
      formErrors.surgeryDate = "Surgery date is required";
    }

    if (!String(surgeryCategory).trim()) {
      formErrors.surgeryCategory = "Surgery category is required";
    }

    if (!startTime.trim()) {
      formErrors.startTime = "Start Time is required";
    }

    if (!endTime.trim()) {
      formErrors.endTime = "End Time is required";
    }

    const startMinutes = toMinutes(startTime);
    const endMinutes = toMinutes(endTime);

    if (!Number.isNaN(startMinutes) && !Number.isNaN(endMinutes) && startMinutes >= endMinutes) {
      formErrors.endTime = "End Time must be greater than Start Time";
    }

    setErrors(formErrors);
    return Object.keys(formErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setAlert("");

    if (!validate()) return;

    try {
      await updateSurgery(id, {
        doctorId: Number(doctorId),
        surgeryDate,
        surgeryCategory,
        startTime,
        endTime
      });
      setAlert("Surgery updated successfully");
      setTimeout(() => navigate("/surgeries"), 900);
    } catch (err) {
      setErrors({
        api: err?.response?.data?.message || "Failed to update surgery"
      });
    }
  };

  return (
    <div className="container">
      <h2 className="text-center mb-4">Update Surgery</h2>

      <div className="row justify-content-center">
        <div className="col-md-6">
          {alert && <div className="alert alert-success">{alert}</div>}
          {errors.api && <div className="alert alert-danger">{errors.api}</div>}

          <form className="card p-4 shadow-sm" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Surgery ID</label>
              <input className="form-control" value={id} disabled />
            </div>

            <div className="mb-3">
              <label className="form-label">Surgery Category</label>
              <select
                className={`form-select ${errors.surgeryCategory ? "is-invalid" : ""}`}
                value={surgeryCategory}
                onChange={handleCategoryChange}
              >
                <option value="">Select specialization</option>
                {specializations.map((item) => (
                  <option
                    key={item.specializationCode}
                    value={item.specializationCode}
                  >
                    {item.specializationName} ({item.specializationCode})
                  </option>
                ))}
              </select>
              {errors.surgeryCategory && (
                <div className="invalid-feedback">{errors.surgeryCategory}</div>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label">Doctor</label>
              <select
                className={`form-select ${errors.doctorId ? "is-invalid" : ""}`}
                value={doctorId}
                onChange={(e) => setDoctorId(e.target.value)}
                disabled={!surgeryCategory || loadingDoctors}
              >
                <option value="">
                  {loadingDoctors
                    ? "Loading doctors..."
                    : surgeryCategory
                    ? doctors.length
                      ? "Select doctor"
                      : "No doctors for this category"
                    : "Select category first"}
                </option>
                {doctors.map((doctor) => (
                  <option key={doctor.doctorId} value={doctor.doctorId}>
                    {doctor.doctorName} ({doctor.doctorId})
                  </option>
                ))}
              </select>
              {errors.doctorId && (
                <div className="invalid-feedback">{errors.doctorId}</div>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label">Surgery Date</label>
              <input
                type="date"
                className={`form-control ${errors.surgeryDate ? "is-invalid" : ""}`}
                value={surgeryDate}
                onChange={(e) => setSurgeryDate(e.target.value)}
              />
              {errors.surgeryDate && (
                <div className="invalid-feedback">{errors.surgeryDate}</div>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label">Start Time</label>
              <input
                type="text"
                className={`form-control ${errors.startTime ? "is-invalid" : ""}`}
                placeholder="HH:mm"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
              />
              {errors.startTime && (
                <div className="invalid-feedback">{errors.startTime}</div>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label">End Time</label>
              <input
                type="text"
                className={`form-control ${errors.endTime ? "is-invalid" : ""}`}
                placeholder="HH:mm"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
              />
              {errors.endTime && (
                <div className="invalid-feedback">{errors.endTime}</div>
              )}
            </div>

            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-primary">
                Update Surgery
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate("/surgeries")}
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

export default UpdateSurgery;