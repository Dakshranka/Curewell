import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  createSurgery,
  getSpecializations,
  getDoctorsBySpecialization
} from "../services/api";

const toMinutes = (timeValue) => {
  const match = String(timeValue || "").match(/^([01]\d|2[0-3]):([0-5]\d)(:([0-5]\d))?$/);
  if (!match) return NaN;
  return Number(match[1]) * 60 + Number(match[2]);
};

const AddSurgery = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    doctorId: "",
    surgeryDate: "",
    startTime: "",
    endTime: "",
    surgeryCategory: ""
  });
  const [errors, setErrors] = useState({});
  const [alert, setAlert] = useState("");
  const [specializations, setSpecializations] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loadingDoctors, setLoadingDoctors] = useState(false);

  useEffect(() => {
    const loadSpecializations = async () => {
      try {
        const response = await getSpecializations();
        setSpecializations(response.data?.data || []);
      } catch (err) {
        setErrors((prev) => ({
          ...prev,
          api:
            err?.response?.data?.message ||
            "Failed to load specialization list"
        }));
      }
    };

    loadSpecializations();
  }, []);

  const handleChange = async (event) => {
    const { name, value } = event.target;

    if (name === "surgeryCategory") {
      const selectedCode = value.trim().toUpperCase();
      setForm((prev) => ({
        ...prev,
        surgeryCategory: selectedCode,
        doctorId: ""
      }));
      setDoctors([]);

      if (!selectedCode) {
        return;
      }

      try {
        setLoadingDoctors(true);
        const response = await getDoctorsBySpecialization(selectedCode);
        setDoctors(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        setErrors((prev) => ({
          ...prev,
          api:
            err?.response?.data?.message ||
            "Failed to load doctors for selected category"
        }));
      } finally {
        setLoadingDoctors(false);
      }

      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!String(form.doctorId).trim()) {
      nextErrors.doctorId = "Doctor is required";
    }
    if (!form.surgeryDate) nextErrors.surgeryDate = "Surgery date is required";
    if (!form.startTime.trim()) nextErrors.startTime = "Start time is required";
    if (!form.endTime.trim()) nextErrors.endTime = "End time is required";
    if (!form.surgeryCategory.trim()) {
      nextErrors.surgeryCategory = "Surgery category is required";
    }

    const startMinutes = toMinutes(form.startTime);
    const endMinutes = toMinutes(form.endTime);

    if (!Number.isNaN(startMinutes) && !Number.isNaN(endMinutes) && startMinutes >= endMinutes) {
      nextErrors.endTime = "End time must be greater than start time";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setAlert("");

    if (!validate()) return;

    try {
      await createSurgery({
        doctorId: Number(form.doctorId),
        surgeryDate: form.surgeryDate,
        startTime: form.startTime.trim(),
        endTime: form.endTime.trim(),
        surgeryCategory: form.surgeryCategory.trim().toUpperCase()
      });

      setAlert("Surgery created successfully");
      setForm({
        doctorId: "",
        surgeryDate: "",
        startTime: "",
        endTime: "",
        surgeryCategory: ""
      });

      setTimeout(() => navigate("/surgeries"), 900);
    } catch (err) {
      setErrors({
        api: err?.response?.data?.message || "Failed to create surgery"
      });
    }
  };

  return (
    <div className="container">
      <h2 className="text-center mb-4">Add Surgery</h2>

      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-6">
          {alert && <div className="alert alert-success">{alert}</div>}
          {errors.api && <div className="alert alert-danger">{errors.api}</div>}

          <form className="card p-4 shadow-sm" onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Doctor</label>
              <select
                name="doctorId"
                className={`form-select ${errors.doctorId ? "is-invalid" : ""}`}
                value={form.doctorId}
                onChange={handleChange}
                disabled={!form.surgeryCategory || loadingDoctors}
              >
                <option value="">
                  {loadingDoctors
                    ? "Loading doctors..."
                    : form.surgeryCategory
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
              {errors.doctorId && <div className="invalid-feedback">{errors.doctorId}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label">Surgery Date</label>
              <input
                type="date"
                name="surgeryDate"
                className={`form-control ${errors.surgeryDate ? "is-invalid" : ""}`}
                value={form.surgeryDate}
                onChange={handleChange}
              />
              {errors.surgeryDate && (
                <div className="invalid-feedback">{errors.surgeryDate}</div>
              )}
            </div>

            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label">Start Time</label>
                <input
                  type="text"
                  name="startTime"
                  className={`form-control ${errors.startTime ? "is-invalid" : ""}`}
                  value={form.startTime}
                  onChange={handleChange}
                  placeholder="HH:mm"
                />
                {errors.startTime && (
                  <div className="invalid-feedback">{errors.startTime}</div>
                )}
              </div>

              <div className="col-md-6">
                <label className="form-label">End Time</label>
                <input
                  type="text"
                  name="endTime"
                  className={`form-control ${errors.endTime ? "is-invalid" : ""}`}
                  value={form.endTime}
                  onChange={handleChange}
                  placeholder="HH:mm"
                />
                {errors.endTime && <div className="invalid-feedback">{errors.endTime}</div>}
              </div>
            </div>

            <div className="mt-3 mb-3">
              <label className="form-label">Surgery Category</label>
              <select
                name="surgeryCategory"
                className={`form-select ${errors.surgeryCategory ? "is-invalid" : ""}`}
                value={form.surgeryCategory}
                onChange={handleChange}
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

            <button type="submit" className="btn btn-primary">
              Add Surgery
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddSurgery;
