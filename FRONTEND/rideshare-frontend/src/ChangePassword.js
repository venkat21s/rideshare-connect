import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ChangePassword({ user, setUser }) {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (newPassword !== confirmPassword) {
      setError("New password and confirmation do not match.");
      return;
    }
    try {
      const payload = {
        email: user.email,
        oldPassword,
        newPassword
      };
      await axios.post("http://localhost:8081/api/users/change-password", payload);
      setSuccess("Password changed successfully. Please log in again.");
      // clear user and redirect to login after short delay
      setTimeout(() => {
        localStorage.removeItem("user");
        setUser(null);
        navigate("/login");
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to change password.");
    }
  };

  const formStyle = {
    maxWidth: "400px",
    margin: "40px auto",
    padding: "20px",
    background: "white",
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    border: "1px solid #ccc",
    borderRadius: "4px"
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    background: "#667eea",
    color: "white",
    border: "none",
    borderRadius: "4px",
    fontWeight: "bold",
    cursor: "pointer"
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🔒 Change Password</h2>
      {error && <div style={{ color: "#c00" }}>{error}</div>}
      {success && <div style={{ color: "#090" }}>{success}</div>}
      <form style={formStyle} onSubmit={handleSubmit}>
        <label>Current password</label>
        <input
          type="password"
          style={inputStyle}
          value={oldPassword}
          onChange={(e) => setOldPassword(e.target.value)}
          required
        />
        <label>New password</label>
        <input
          type="password"
          style={inputStyle}
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
        />
        <label>Confirm new password</label>
        <input
          type="password"
          style={inputStyle}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />
        <button type="submit" style={buttonStyle}>Change Password</button>
      </form>
    </div>
  );
}

export default ChangePassword;
