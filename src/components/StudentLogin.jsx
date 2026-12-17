
import {
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
} from "lucide-react";

import "./StudentLogin.css";

function StudentLogin({
  email,
  setEmail,
  password,
  setPassword,
  showPassword,
  setShowPassword,
  handleLogin,
  message,
}) {
  return (
    <form onSubmit={handleLogin}>
      <div className="input-group">
        <label htmlFor="student-email">Email address</label>

        <div className="input-wrap">
          <Mail size={18} />

          <input
            id="student-email"
            type="email"
            placeholder="student@umt.edu.pk"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </div>
      </div>

      <div className="input-group">
        <div className="password-label">
          <label htmlFor="student-password">Password</label>
        </div>

        <div className="input-wrap">
          <LockKeyhole size={18} />

          <input
            id="student-password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />

          <button
            type="button"
            className="show-password"
            onClick={() => setShowPassword(!showPassword)}
            aria-label="Toggle password visibility"
          >
            {showPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        </div>
      </div>

      <button type="submit" className="sign-in-button">
        <span>Sign in as Student</span>
        <ArrowRight size={18} />
      </button>

      {message && (
        <div className="form-message" role="alert">
          {message}
        </div>
      )}
    </form>
  );
}

export default StudentLogin;
