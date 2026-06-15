import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

function VerifyCertificate() {

  const { id } = useParams();

  const [certificate, setCertificate] = useState(null);

  useEffect(() => {

    axios
      .get(`http://localhost:5000/api/certificate/${id}`)
      .then((res) => setCertificate(res.data))
      .catch(() => setCertificate(null));

  }, [id]);

  return (
    <div className="container mt-5">

      {certificate ? (

        <div className="card p-5 shadow">

          <h1 className="text-success">
            Certificate Verified ✅
          </h1>

          <hr />

          <h4>
            Certificate ID:
            {" "}
            {certificate.certificateId}
          </h4>

          <h4>
            Student Name:
            {" "}
            {certificate.studentName}
          </h4>

          <h4>
            Domain:
            {" "}
            {certificate.domain}
          </h4>

          <h4>
            Start Date:
            {" "}
            {certificate.startDate}
          </h4>

          <h4>
            End Date:
            {" "}
            {certificate.endDate}
          </h4>

        </div>

      ) : (

        <div className="card p-5 shadow">

          <h1 className="text-danger">
            Invalid Certificate ❌
          </h1>

        </div>

      )}

    </div>
  );
}

export default VerifyCertificate;