import React from "react";

function Features() {
  return (
    <div className="container mt-5" id="features">

      <h2 className="text-center mb-5">
        Features
      </h2>

      <div className="row">

        <div className="col-md-4">
          <div className="card shadow p-4">
            <h4>Authentication</h4>
            <p>
              Secure Admin Login with JWT
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow p-4">
            <h4>Excel Upload</h4>
            <p>
              Upload bulk certificates instantly
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow p-4">
            <h4>QR Verification</h4>
            <p>
              Verify certificates online
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Features;