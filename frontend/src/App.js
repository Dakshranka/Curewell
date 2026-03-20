import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ViewDoctors from "./components/ViewDoctors";
import AddDoctor from "./components/AddDoctor";
import ViewSpecializations from "./components/ViewSpecializations";
import ViewDoctorsBySpecialization from "./components/ViewDoctorsBySpecialization";
import ViewTodaySurgery from "./components/ViewTodaySurgery";
import UpdateSurgery from "./components/UpdateSurgery";
import AddSurgery from "./components/AddSurgery";
import UpdateDoctor from "./components/UpdateDoctor";

const App = () => {
  return (
    <div className="min-vh-100 bg-light">
      <Navbar />
      <div className="pb-4">
        <Routes>
          <Route path="/" element={<ViewDoctors />} />
          <Route path="/add-doctor" element={<AddDoctor />} />
          <Route path="/specializations" element={<ViewSpecializations />} />
          <Route
            path="/specializations/:code/doctors"
            element={<ViewDoctorsBySpecialization />}
          />
          <Route path="/surgeries" element={<ViewTodaySurgery />} />
          <Route path="/add-surgery" element={<AddSurgery />} />
          <Route path="/surgery/:id/edit" element={<UpdateSurgery />} />
          <Route path="/doctors/:id/edit" element={<UpdateDoctor />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;