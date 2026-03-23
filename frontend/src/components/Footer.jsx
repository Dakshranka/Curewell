import React from "react";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-3 mt-auto">
      <div className="container text-center">
        <small>
          CureWell Hospital Management System | {new Date().getFullYear()}
        </small>
      </div>
    </footer>
  );
};

export default Footer;