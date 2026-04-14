import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    if (!name || !email || !password) {
      alert("Please fill in all fields");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
      });

      const loginRes = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      localStorage.setItem("user", JSON.stringify(loginRes.data.user));
      localStorage.setItem("token", loginRes.data.token);

      alert("Registration successful.");
      navigate("/dashboard");
    } catch (err) {
      const message = err.response?.data?.msg || "Registration Failed";
      alert(message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-400 to-blue-700">
      <div className="backdrop-blur-lg bg-white/30 p-8 rounded-3xl shadow-2xl w-80 text-center">
        <div className="text-5xl mb-4">📝</div>

        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Create Account
        </h2>

        <input
          type="text"
          placeholder="Full name"
          className="w-full p-3 mb-4 rounded-full bg-white/70 outline-none"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 rounded-full bg-white/70 outline-none"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 rounded-full bg-white/70 outline-none"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleRegister}
          className="w-full bg-blue-700 text-white py-2 rounded-full hover:bg-blue-800 transition"
        >
          Register
        </button>

        <p className="text-sm text-gray-700 mt-4">
          Already registered?{" "}
          <Link to="/" className="font-semibold text-blue-800 hover:underline">
            Back to login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
