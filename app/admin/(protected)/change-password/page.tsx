"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import "./change-password.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function ChangePasswordPage() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] =
  useState(false);

const [showNewPassword, setShowNewPassword] =
  useState(false);

const [showConfirmPassword, setShowConfirmPassword] =
  useState(false);

  const [loading, setLoading] = useState(false);

  const handleChangePassword = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        "/api/admin/change-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            currentPassword,
            newPassword,
          }),
        }
      );

      const data = await res.json();

      if (data.success) {
        toast.success("Password updated");

        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="seo-page">
      <h1>Change Password</h1>

      <form onSubmit={handleChangePassword}>
        {/* CURRENT PASSWORD */}
<div className="seo-form-group">
  <label>Current Password</label>

  <div className="password-wrapper">
    <input
      type={
        showCurrentPassword ? "text" : "password"
      }
      placeholder="Enter current password"
      value={currentPassword}
      onChange={(e) =>
        setCurrentPassword(e.target.value)
      }
      required
    />

    <span
      className="eye-icon"
      onClick={() =>
        setShowCurrentPassword(
          !showCurrentPassword
        )
      }
    >
      {showCurrentPassword ? (
        <FaEyeSlash />
      ) : (
        <FaEye />
      )}
    </span>
  </div>
</div>

        {/* NEW PASSWORD */}
<div className="seo-form-group">
  <label>New Password</label>

  <div className="password-wrapper">
    <input
      type={showNewPassword ? "text" : "password"}
      placeholder="Enter new password"
      value={newPassword}
      onChange={(e) =>
        setNewPassword(e.target.value)
      }
      required
    />

    <span
      className="eye-icon"
      onClick={() =>
        setShowNewPassword(!showNewPassword)
      }
    >
      {showNewPassword ? (
        <FaEyeSlash />
      ) : (
        <FaEye />
      )}
    </span>
  </div>
</div>

        {/* CONFIRM PASSWORD */}
   <div className="seo-form-group">
  <label>Confirm Password</label>

  <div className="password-wrapper">
    <input
      type={
        showConfirmPassword ? "text" : "password"
      }
      placeholder="Confirm new password"
      value={confirmPassword}
      onChange={(e) =>
        setConfirmPassword(e.target.value)
      }
      required
    />

    <span
      className="eye-icon"
      onClick={() =>
        setShowConfirmPassword(
          !showConfirmPassword
        )
      }
    >
      {showConfirmPassword ? (
        <FaEyeSlash />
      ) : (
        <FaEye />
      )}
    </span>
  </div>
</div>

        <button type="submit" disabled={loading}>
          {loading
            ? "Updating..."
            : "Update Password"}
        </button>
      </form>
    </div>
  );
}