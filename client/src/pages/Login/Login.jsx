import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../services/authService";
import { Link } from "react-router-dom";
import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import AuthLayout from "../../components/auth/AuthLayout";

import "./Login.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    const newErrors = {};

    // Email Validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email";
    }

    // Password Validation
    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password =
        "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  if (!validate()) return;

  try {
    setLoading(true);

    const data = await loginUser(formData);

    // Save JWT
    localStorage.setItem("token", data.token);

    // Optional: Save user info
    localStorage.setItem("user", JSON.stringify(data.user));

    alert("Login Successful");

    navigate("/dashboard");

  } catch (error) {

    alert(
      error.response?.data?.message ||
      "Login Failed"
    );

  } finally {

    setLoading(false);

  }
};

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Login to continue monitoring your websites."
    >
      <form onSubmit={handleSubmit}>

        {/* Email */}

        <div className="mb-3">
          <label className="form-label">
            Email Address
          </label>

          <div className="input-group">

            <span className="input-group-text">
              <FaEnvelope />
            </span>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter your email"
            />

          </div>

          {errors.email && (
            <small className="text-danger">
              {errors.email}
            </small>
          )}
        </div>

        {/* Password */}

        <div className="mb-3">

          <label className="form-label">
            Password
          </label>

          <div className="input-group">

            <span className="input-group-text">
              <FaLock />
            </span>

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter your password"
            />

            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() =>
                setShowPassword(!showPassword)
              }
            >
              {showPassword ? (
                <FaEyeSlash />
              ) : (
                <FaEye />
              )}
            </button>

          </div>

          {errors.password && (
            <small className="text-danger">
              {errors.password}
            </small>
          )}

        </div>

        {/* Remember Me */}

        <div className="d-flex justify-content-between align-items-center mb-4">

          <div className="form-check">

            <input
              className="form-check-input"
              type="checkbox"
              id="remember"
            />

            <label
              className="form-check-label"
              htmlFor="remember"
            >
              Remember Me
            </label>

          </div>

          <Link
            to="/forgot-password"
            className="text-decoration-none"
          >
            Forgot Password?
          </Link>

        </div>

        {/* Login Button */}

        <button
          type="submit"
          className="btn btn-primary w-100 py-2"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {/* Register Link */}

        <p className="text-center mt-4 mb-0">
          Don't have an account?

          <Link
            to="/register"
            className="ms-2 text-decoration-none fw-bold"
          >
            Register
          </Link>

        </p>

      </form>
    </AuthLayout>
  );
}

export default Login;