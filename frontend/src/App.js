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
import Home from "./components/Home";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="min-vh-100 bg-light d-flex flex-column">
      <Navbar />
      <main className="flex-grow-1 pb-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<ViewDoctors />} />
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
      </main>
      <Footer />
    </div>
  );
};

export default App;