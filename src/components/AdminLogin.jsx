
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, Mail, LockKeyhole, ArrowRight } from "lucide-react";

function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    navigate("/admin-dashboard");
  };

  return (
    <div className="admin-login-container">
      <div className="admin-login-card">
        <ShieldCheck size={42} color="#3974d8" />

        <h1>Admin Login</h1>
        <p>Sign in to manage IntelliCare Happiness Center</p>

        <form onSubmit={handleLogin}>
          <label>Email Address</label>
          <div className="admin-input">
            <Mail size={18} />
            <input
              type="email"
              placeholder="Enter admin email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <label>Password</label>
          <div className="admin-input">
            <LockKeyhole size={18} />
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit">
            Sign in as Admin <ArrowRight size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;
