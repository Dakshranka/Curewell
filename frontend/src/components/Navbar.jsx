import React from "react";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const linkClass = ({ isActive }) =>
    `nav-link text-white ${isActive ? "fw-bold text-decoration-underline" : ""}`;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-black mb-4">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          CureWell
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink to="/doctors" className={linkClass}>
                View Doctors
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/specializations" className={linkClass}>
                View Specializations
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/surgeries" className={linkClass}>
                View Today&apos;s Surgery
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/add-surgery" className={linkClass}>
                Add Surgery
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/add-doctor" className={linkClass}>
                Add Doctor
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;