import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

import AuthLayout from "../../components/auth/AuthLayout";
import "./Register.css";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password =
        "Password must be at least 6 characters";
    }

    if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword =
        "Passwords do not match";
    }

    if (!formData.acceptTerms) {
      newErrors.acceptTerms =
        "Please accept Terms & Conditions";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);

    console.log(formData);

    setTimeout(() => {
      setLoading(false);
      alert("Frontend Registration Successful");
    }, 1500);
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Register to start monitoring your websites."
    >
      <form onSubmit={handleSubmit}>

        {/* Full Name */}

        <div className="mb-3">
          <label className="form-label">
            Full Name
          </label>

          <div className="input-group">
            <span className="input-group-text">
              <FaUser />
            </span>

            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter your name"
            />
          </div>

          {errors.fullName && (
            <small className="text-danger">
              {errors.fullName}
            </small>
          )}
        </div>

        {/* Email */}

        <div className="mb-3">
          <label className="form-label">
            Email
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

        {/* Confirm Password */}

        <div className="mb-3">

          <label className="form-label">
            Confirm Password
          </label>

          <div className="input-group">

            <span className="input-group-text">
              <FaLock />
            </span>

            <input
              type={showConfirm ? "text" : "password"}
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="form-control"
            />

            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() =>
                setShowConfirm(!showConfirm)
              }
            >
              {showConfirm ? (
                <FaEyeSlash />
              ) : (
                <FaEye />
              )}
            </button>

          </div>

          {errors.confirmPassword && (
            <small className="text-danger">
              {errors.confirmPassword}
            </small>
          )}
        </div>

        {/* Terms */}

        <div className="form-check mb-3">

          <input
            className="form-check-input"
            type="checkbox"
            name="acceptTerms"
            checked={formData.acceptTerms}
            onChange={handleChange}
            id="terms"
          />

          <label
            className="form-check-label"
            htmlFor="terms"
          >
            I accept the Terms & Conditions
          </label>

        </div>

        {errors.acceptTerms && (
          <small className="text-danger d-block mb-3">
            {errors.acceptTerms}
          </small>
        )}

        <button
          className="btn btn-primary w-100"
          disabled={loading}
        >
          {loading
            ? "Creating Account..."
            : "Register"}
        </button>

        <p className="text-center mt-4">

          Already have an account?

          <Link
            to="/login"
            className="ms-2 text-decoration-none fw-bold"
          >
            Login
          </Link>

        </p>

      </form>
    </AuthLayout>
  );
}

export default Register;