import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../../services/authService";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      alert("Please fill all fields.");
      return;
    }

    if (formData.password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await registerUser({
        name: formData.fullName,
        email: formData.email,
        password: formData.password,
      });

      if (response.success) {
        localStorage.setItem("token", response.token);

        alert(response.message || "Registration Successful");

        navigate("/dashboard");
      } else {
        alert(response.message || "Registration failed.");
      }
    } catch (error) {
      console.error("Registration Error:", error);

      alert(
        error.response?.data?.message ||
          error.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
<div className="register-container">

{/*<h2>🛡 Website Defacement Monitor</h2>*/}
<h2 style={{ color: "red", fontSize: "50px" }}>
  THIS IS THE REGISTER PAGE
</h2>

<form onSubmit={handleSubmit}>

<input
type="text"
name="fullName"
placeholder="👤 Full Name"
value={formData.fullName}
onChange={handleChange}
/>

<input
type="email"
name="email"
placeholder="📧 Email Address"
value={formData.email}
onChange={handleChange}
/>

<input
type="password"
name="password"
placeholder="🔒 Password"
value={formData.password}
onChange={handleChange}
/>

<input
type="password"
name="confirmPassword"
placeholder="🔒 Confirm Password"
value={formData.confirmPassword}
onChange={handleChange}
/>

<button type="submit" disabled={loading}>
{loading ? "Creating Account..." : "Create Account"}
</button>

</form>

<p>
Already have an account?
{" "}
<Link to="/login">
Login
</Link>
</p>

</div>
);
}
export default Register;