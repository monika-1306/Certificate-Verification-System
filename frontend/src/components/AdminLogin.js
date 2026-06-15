import React, { useState } from "react";
import axios from "axios";

function AdminLogin() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {

    try {

      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          username,
          password
        }
      );

      localStorage.setItem(
        "token",
        response.data.token
      );

      alert("Login Successful");

      window.location.reload();

    } catch (error) {

      alert("Invalid Credentials");

    }
  };

  return (
    <div className="card p-4 mb-4">

      <h3>Admin Login</h3>

      <input
        className="form-control mb-3"
        placeholder="Username"
        value={username}
        onChange={(e) =>
          setUsername(e.target.value)
        }
      />

      <input
        type="password"
        className="form-control mb-3"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      <button
        className="btn btn-success"
        onClick={login}
      >
        Login
      </button>

    </div>
  );
}

export default AdminLogin;