import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("token", res.data.token);

      window.location.href = "/dashboard";
    } catch (err) {
      console.log(err);
      alert("Login Failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-400 to-blue-600">

      {/* Glass Card */}
      <div className="backdrop-blur-lg bg-white/30 p-8 rounded-3xl shadow-2xl w-80 text-center">

        {/* Icon */}
        <div className="text-5xl mb-4">👤</div>

        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          User Login
        </h2>

        {/* Email */}
        <input
          type="email"
          placeholder="Username"
          className="w-full p-3 mb-4 rounded-full bg-white/70 outline-none"
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-3 rounded-full bg-white/70 outline-none"
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Forgot */}
        <p className="text-sm text-gray-600 mb-5 cursor-pointer">
          Forgot Password?
        </p>

        {/* Button */}
        <button
          onClick={handleLogin}
          className="w-full bg-blue-700 text-white py-2 rounded-full hover:bg-blue-800 transition"
        >
          Login
        </button>

        <p className="text-sm text-gray-700 mt-4">
          New user?{" "}
          <Link to="/register" className="font-semibold text-blue-800 hover:underline">
            Create an account
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;