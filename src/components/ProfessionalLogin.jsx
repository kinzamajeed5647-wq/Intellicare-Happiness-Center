
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, Mail, Lock, Eye, EyeOff, ArrowLeft } from "lucide-react";
import "./ProfessionalLogin.css";

function ProfessionalLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!email.trim() || !password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    navigate("/professional-dashboard");
  }

  return (
    <div className="professional-login-page">
      <button
        className="professional-back-button"
        onClick={() => navigate("/")}
        type="button"
      >
        <ArrowLeft size={18} /> Back
      </button>

      <div className="professional-login-card">
        <div className="professional-login-logo">
          <Heart size={28} />
        </div>

        <h1>Welcome Back</h1>
        <p className="professional-login-subtitle">
          Sign in to your IntelliCare professional account.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="professional-email">Email Address</label>
          <div className="professional-input-wrapper">
            <Mail size={18} />
            <input
              id="professional-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <label htmlFor="professional-password">Password</label>
          <div className="professional-input-wrapper">
            <Lock size={18} />
            <input
              id="professional-password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="professional-password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {error && <p className="professional-login-error">{error}</p>}

          <button className="professional-login-submit" type="submit">
            Sign In
          </button>
        </form>

        <p className="professional-login-footer">
          IntelliCare Happiness Center
        </p>
      </div>
    </div>
  );
}

export default ProfessionalLogin;
