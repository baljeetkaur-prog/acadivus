"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import "./Login.css";
import toast from "react-hot-toast";

export default function AdminLogin() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
const [loading, setLoading] = useState(false);
const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();

  setError("");
  setLoading(true);

  try {
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await res.json();

    if (data.success) {
      toast.success("Login successful!");

      setTimeout(() => {
        router.push("/admin/dashboard");
      }, 800);
    } else {
      toast.error(data.message);
      setError(data.message);
    }
  } catch (error) {
    toast.error("Something went wrong");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="admin-login-page">
      <form onSubmit={handleLogin} className="admin-login-card">

        <div className="admin-logo-wrapper">
          <img src="/images/admin_logo.png" alt="Acadivus Logo" />
        </div>

      <h1 className="admin-login-title">Admin Login</h1>

<p className="admin-login-subtitle">
  Sign in to access your admin dashboard
</p>

        <input
          className="admin-login-input"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

   {/* PASSWORD FIELD */}
<div className="admin-password-wrapper">
  <input
    className="admin-login-input"
    type={showPassword ? "text" : "password"}
    placeholder="Password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />

  <span
    className="admin-eye-icon"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? <FaEyeSlash /> : <FaEye />}
  </span>
</div>

        {error && (
          <p className="admin-login-error">{error}</p>
        )}

   <button className="admin-login-button" disabled={loading}>
  {loading ? "Signing In..." : "Sign In"}
</button>
      </form>
    </div>
  );
}