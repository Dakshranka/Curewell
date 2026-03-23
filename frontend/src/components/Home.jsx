import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <section className="container py-5">
      <div className="p-4 p-md-5 bg-white border rounded-4 shadow-sm">
        <h1 className="display-6 fw-bold mb-3">Welcome to CureWell</h1>
        <p className="lead text-secondary mb-4">
          Manage doctors, specializations, and daily surgeries from one place.
        </p>
        <div className="d-flex flex-wrap gap-2">
          <Link to="/doctors" className="btn btn-dark">
            View Doctors
          </Link>
          <Link to="/specializations" className="btn btn-outline-dark">
            View Specializations
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Home;