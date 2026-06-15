import React, { useState, useRef } from "react";
import axios from "axios";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { QRCodeCanvas } from "qrcode.react";
import UserRegister from "../components/UserRegister";

import AdminLogin from "../components/AdminLogin";
import UploadExcel from "../components/UploadExcel";
import Navbar from "../components/Navbar";
import Features from "../components/Features";
import Footer from "../components/Footer";

function Home() {
  const [certificateId, setCertificateId] = useState("");
  const [certificate, setCertificate] = useState(null);
  const [error, setError] = useState("");

  const certificateRef = useRef();

  const token = localStorage.getItem("token");

  const searchCertificate = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/certificate/${certificateId}`
      );

      setCertificate(res.data);
      setError("");
    } catch (err) {
      setCertificate(null);
      setError("Certificate Not Found");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    alert("Logged Out Successfully");
    window.location.reload();
  };

  const downloadPDF = async () => {
    const input = certificateRef.current;

    const canvas = await html2canvas(input, {
      scale: 2,
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("landscape", "mm", "a4");

    const imgWidth = 277;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 10, 10, imgWidth, imgHeight);

    pdf.save(`${certificate.certificateId}.pdf`);
  };

  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <div className="main-card p-4">

          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold text-primary">
              Certificate Verification System
            </h1>

            <p className="lead text-muted">
              Secure • Fast • Trusted Certificate Verification Platform
            </p>
          </div>

          {!token ? (
  <>
    <AdminLogin />
    <UserRegister />
  </>
) : (
            <>
              <div className="text-end mb-3">
                <button
                  className="btn btn-danger"
                  onClick={logout}
                >
                  Logout
                </button>
              </div>

              <UploadExcel />
            </>
          )}

          <div className="input-group mb-4 mt-4">
            <input
              type="text"
              className="form-control"
              placeholder="Enter Certificate ID"
              value={certificateId}
              onChange={(e) => setCertificateId(e.target.value)}
            />

            <button
              className="btn btn-primary"
              onClick={searchCertificate}
            >
              Search
            </button>
          </div>

          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}

          {certificate && (
            <>
              <div
                ref={certificateRef}
                className="certificate mt-3"
              >
                <h1 className="certificate-title">
                  INTERNSHIP CERTIFICATE
                </h1>

                <hr />

                <p className="fs-5">
                  This is to certify that
                </p>

                <h2 className="student-name">
                  {certificate.studentName}
                </h2>

                <p className="fs-5">
                  has successfully completed the internship in
                </p>

                <h3 className="domain">
                  {certificate.domain}
                </h3>

                <p className="fs-5">
                  during the period from
                </p>

                <h5>
                  {certificate.startDate} to {certificate.endDate}
                </h5>

                <br />

                <h5>
                  Certificate ID : {certificate.certificateId}
                </h5>

                <div className="qr-box mt-4">
                  <QRCodeCanvas
                    value={`http://localhost:3000/verify/${certificate.certificateId}`}
                    size={120}
                  />
                </div>

                <p className="mt-2">
                  Scan QR for Verification
                </p>

                <hr />

                <div className="row mt-4">
                  <div className="col text-start">
                    <h6>
                      Issue Date :
                      {" "}
                      {new Date().toLocaleDateString()}
                    </h6>
                  </div>

                  <div className="col text-end">
                    <h6>
                      Certificate No :
                      {" "}
                      {certificate.certificateId}
                    </h6>
                  </div>
                </div>

                <div className="row mt-5">
                  <div className="col text-start">
                    <h5>Project Coordinator</h5>
                    <br />
                    <hr />
                    <small>Coordinator Signature</small>
                  </div>

                  <div className="col text-end">
                    <h5>Authorized Signatory</h5>
                    <br />
                    <hr />
                    <small>Company Signature</small>
                  </div>
                </div>
              </div>

              <div className="text-center mt-4">
                <button
                  className="btn btn-success download-btn"
                  onClick={downloadPDF}
                >
                  Download PDF
                </button>
              </div>
            </>
          )}

        </div>

      </div>

      <Features />

      <Footer />
    </>
  );
}

export default Home;
