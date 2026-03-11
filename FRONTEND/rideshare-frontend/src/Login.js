import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [focusedInput, setFocusedInput] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [hoveredButton, setHoveredButton] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!email || !password) {
      setErrorMessage("Please fill in all fields");
      return;
    }

    try {
      const response = await axios.post("http://localhost:8081/api/users/login", {
        email: email,
        password: password
      });

      // Store the user data except for password
      if (response.data) {
        const safeUser = { ...response.data };
        delete safeUser.password;
        localStorage.setItem("user", JSON.stringify(safeUser));
        localStorage.setItem("userEmail", email);
        setUser(safeUser);
      }

      setSuccessMessage("Login Successful! Redirecting...");
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (error) {
      setErrorMessage(error.response?.data?.message || "Invalid email or password");
    }
  };

  const containerStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "20px"
  };

  const formContainerStyle = {
    background: "white",
    padding: "50px 40px",
    borderRadius: "10px",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
    width: "100%",
    maxWidth: "450px"
  };

  const headingStyle = {
    textAlign: "center",
    color: "#333",
    marginBottom: "10px",
    fontSize: "28px",
    fontWeight: "bold",
    letterSpacing: "0.5px"
  };

  const subheadingStyle = {
    textAlign: "center",
    color: "#666",
    marginBottom: "30px",
    fontSize: "15px"
  };

  const formGroupStyle = {
    marginBottom: "22px"
  };

  const labelStyle = {
    display: "block",
    marginBottom: "8px",
    color: "#555",
    fontWeight: "600",
    fontSize: "14px"
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 15px",
    border: "2px solid #e0e0e0",
    borderRadius: "6px",
    fontSize: "16px",
    boxSizing: "border-box",
    transition: "all 0.3s ease",
    fontFamily: "inherit"
  };

  const inputFocusStyle = {
    ...inputStyle,
    borderColor: "#667eea",
    boxShadow: "0 0 8px rgba(102, 126, 234, 0.3)",
    outline: "none"
  };

  const buttonStyle = {
    width: "100%",
    padding: "13px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "all 0.3s ease",
    marginTop: "10px",
    letterSpacing: "0.5px"
  };

  const errorStyle = {
    background: "#f8d7da",
    color: "#721c24",
    padding: "12px 15px",
    borderRadius: "6px",
    marginBottom: "20px",
    border: "2px solid #f5c6cb",
    textAlign: "center",
    fontWeight: "600"
  };

  const successStyle = {
    background: "#d4edda",
    color: "#155724",
    padding: "12px 15px",
    borderRadius: "6px",
    marginBottom: "20px",
    border: "2px solid #c3e6cb",
    textAlign: "center",
    fontWeight: "600"
  };

  const registerLinkStyle = {
    textAlign: "center",
    marginTop: "20px",
    fontSize: "14px",
    color: "#666"
  };

  const linkStyle = {
    color: "#667eea",
    textDecoration: "none",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "color 0.3s ease"
  };

  return (
    <div style={containerStyle}>
      <div style={formContainerStyle}>
        <h2 style={headingStyle}>🔐 Welcome Back</h2>
        <p style={subheadingStyle}>Login to your RideShare account</p>

        {errorMessage && (
          <div style={errorStyle}>
            ✗ {errorMessage}
          </div>
        )}

        {successMessage && (
          <div style={successStyle}>
            ✓ {successMessage}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div style={formGroupStyle}>
            <label style={labelStyle}>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setFocusedInput("email")}
              onBlur={() => setFocusedInput(null)}
              style={focusedInput === "email" ? inputFocusStyle : inputStyle}
            />
          </div>

          <div style={formGroupStyle}>
            <label style={labelStyle}>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setFocusedInput("password")}
              onBlur={() => setFocusedInput(null)}
              style={focusedInput === "password" ? inputFocusStyle : inputStyle}
            />
          </div>

          <button
            type="submit"
            style={hoveredButton ? { ...buttonStyle, transform: "translateY(-2px)", boxShadow: "0 10px 20px rgba(102, 126, 234, 0.3)" } : buttonStyle}
            onMouseEnter={() => setHoveredButton(true)}
            onMouseLeave={() => setHoveredButton(false)}
          >
            Login
          </button>
        </form>

        <div style={registerLinkStyle}>
          Don't have an account?{" "}
          <a href="/register" style={linkStyle}>
            Sign up here
          </a>
        </div>
      </div>
    </div>
  );
}

export default Login;
