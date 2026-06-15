import React from "react";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">
      <div className="container">
        <a className="navbar-brand fw-bold" href="/">
          Certificate Verification System
        </a>

        <div className="navbar-nav ms-auto">
          <a className="nav-link text-white" href="/">
            Home
          </a>

          <a className="nav-link text-white" href="#features">
            Features
          </a>

          <a className="nav-link text-white" href="#contact">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;