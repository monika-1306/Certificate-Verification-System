import React, { useState } from "react";
import axios from "axios";

function UserRegister() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const registerUser = async () => {
    try {
      const res = await axios.post(
        "http://localhost:5000/api/user/register",
        {
          name,
          email,
          password
        }
      );

      alert(res.data.message);

      setName("");
      setEmail("");
      setPassword("");

    } catch (err) {
      alert("Registration Failed");
    }
  };

  return (
    <div className="card p-4 shadow mb-4">
      <h3>User Registration</h3>

      <input
        className="form-control mb-2"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="form-control mb-2"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        className="form-control mb-3"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className="btn btn-primary"
        onClick={registerUser}
      >
        Register
      </button>
    </div>
  );
}

export default UserRegister;