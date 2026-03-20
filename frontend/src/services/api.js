import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

export const getDoctors = () => client.get("/doctors");
export const addDoctor = (data) => client.post("/doctors", data);
export const updateDoctor = (id, data) => client.put(`/doctors/${id}`, data);
export const deleteDoctor = (id) => client.delete(`/doctors/${id}`);
export const assignDoctorSpecialization = (id, data) =>
  client.post(`/doctors/${id}/specializations`, data);

export const getSpecializations = () => client.get("/specializations");
export const getDoctorsBySpecialization = (code) =>
  client.get(`/specializations/${code}/doctors`);

export const getTodaySurgeries = () => client.get("/surgeries/today");
export const createSurgery = (data) => client.post("/surgeries", data);
export const updateSurgery = (id, data) => client.put(`/surgeries/${id}`, data);

export default client;