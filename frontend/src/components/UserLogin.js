import React, { useState } from "react";
import axios from "axios";

function UserLogin() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {

    try {

      const res = await axios.post(
        "http://localhost:5000/api/user/login",
        {
          username,
          password
        }
      );

      localStorage.setItem(
        "userToken",
        res.data.token
      );

      alert("User Login Success");

    } catch {

      alert("Login Failed");

    }
  };

  return (
    <div className="card p-3 mt-3">
      <h3>User Login</h3>

      <input
        className="form-control mb-2"
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        className="form-control mb-2"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className="btn btn-primary"
        onClick={login}
      >
        Login
      </button>
    </div>
  );
}

export default UserLogin;