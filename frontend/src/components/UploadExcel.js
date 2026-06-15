import React, { useState } from "react";
import axios from "axios";

function UploadExcel() {

  const [file, setFile] = useState(null);

  const uploadFile = async () => {

    try {

      const token =
        localStorage.getItem("token");

      if (!token) {
        alert("Please Login First");
        return;
      }

      const formData = new FormData();

      formData.append("file", file);

      const response = await axios.post(
        "http://localhost:5000/api/upload",
        formData,
        {
          headers: {
            Authorization: token,
            "Content-Type":
              "multipart/form-data"
          }
        }
      );

      alert(response.data.message);

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Upload Failed"
      );
    }
  };

  return (
    <div className="card p-4 mt-4">

      <h3>Upload Excel</h3>

      <input
        type="file"
        className="form-control"
        onChange={(e) =>
          setFile(e.target.files[0])
        }
      />

      <button
        className="btn btn-primary mt-3"
        onClick={uploadFile}
      >
        Upload
      </button>

    </div>
  );
}

export default UploadExcel;