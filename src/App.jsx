import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";

import {
  Heart,
  GraduationCap,
  BriefcaseBusiness,
  ShieldCheck,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  Brain,
  Leaf,
  Shield,
  LogOut,
  Users,
  CalendarDays,
  Settings,
  ClipboardList,
  UserRound,
  Bell,
} from "lucide-react";

import Dashboard from "./pages/Dashboard";
import Chatbot from "./pages/Chatbot";
import Professionals from "./pages/Professionals";
import ProfessionalLogin from "./components/ProfessionalLogin";
import ProfessionalProfile from "./components/ProfessionalProfile";

import "./App.css";

const accountTypes = [
  { name: "Student", icon: GraduationCap, note: "Student portal" },
  { name: "Professional", icon: BriefcaseBusiness, note: "Support team" },
  { name: "Admin", icon: ShieldCheck, note: "Administration" },
];

const roleDetails = {
  Student: {
    heading: "Let's get you started.",
    description: "Sign in to access your personal well-being space.",
    emailPlaceholder: "student@umt.edu.pk",
    destination: "/student-dashboard",
  },
  Admin: {
    heading: "Welcome, Administrator.",
    description: "Sign in to manage the IntelliCare platform.",
    emailPlaceholder: "admin@example.com",
    destination: "/admin-dashboard",
  },
};

function LoginPage() {
  const navigate = useNavigate();

  const [role, setRole] = useState("Student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const selectedRole = roleDetails[role];

  function handleLogin(e) {
    e.preventDefault();
    setMessage("");

    if (!email.trim() || !password.trim()) {
      setMessage("Please enter your email and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setMessage("Please enter a valid email address.");
      return;
    }

    navigate(selectedRole.destination);
  }

  function changeRole(newRole) {
    if (newRole === "Professional") {
      navigate("/professional-login");
      return;
    }

    setRole(newRole);
    setEmail("");
    setPassword("");
    setMessage("");
    setShowPassword(false);
  }

  return (
    <main className="login-page">
      <div className="background-glow glow-left" />
      <div className="background-glow glow-right" />
      <div className="background-ring ring-one" />
      <div className="background-ring ring-two" />

      <header className="topbar">
        <a className="brand" href="/" aria-label="IntelliCare home">
          <span className="brand-icon">
            <Heart size={23} />
          </span>

          <span className="brand-copy">
            <strong>IntelliCare</strong>
            <small>HAPPINESS CENTER</small>
          </span>
        </a>

        <div className="topbar-note">
          <span className="online-dot" />
          A safe space to feel better
        </div>
      </header>

      <section className="login-layout">
        <div className="welcome-panel">
          <div className="welcome-pill">
            <Sparkles size={15} />
            YOUR WELL-BEING MATTERS
          </div>

          <h1>
            Your well-being,
            <span>our priority.</span>
          </h1>

          <p className="welcome-description">
            A supportive space for university life. Find guidance,
            discover helpful resources, and take your next step
            towards feeling better.
          </p>

          <div className="wellness-art" aria-hidden="true">
            <div className="art-circle circle-back" />
            <div className="art-circle circle-front" />

            <div className="art-leaf leaf-one">
              <Leaf size={43} />
            </div>

            <div className="art-leaf leaf-two">
              <Leaf size={31} />
            </div>

            <div className="art-heart">
              <Heart size={45} />
            </div>

            <div className="art-spark spark-one">
              <Sparkles size={20} />
            </div>

            <div className="art-spark spark-two">
              <Sparkles size={14} />
            </div>

            <div className="art-orbit" />
          </div>

          <div className="welcome-points">
            <div className="welcome-point">
              <span className="point-icon">
                <Brain size={17} />
              </span>

              <span>
                <strong>Understand your feelings</strong>
                <small>Start with a supportive conversation</small>
              </span>
            </div>

            <div className="welcome-point">
              <span className="point-icon">
                <Heart size={17} />
              </span>

              <span>
                <strong>Find the right support</strong>
                <small>Connect with suitable guidance</small>
              </span>
            </div>
          </div>
        </div>

        <div className="form-panel">
          <div className="form-heading">
            <div className="form-symbol">
              {role === "Student" ? (
                <GraduationCap size={22} />
              ) : (
                <ShieldCheck size={22} />
              )}
            </div>

            <span className="eyebrow">WELCOME TO INTELLICARE</span>

            <h2>{selectedRole.heading}</h2>
            <p>{selectedRole.description}</p>
          </div>

          <form onSubmit={handleLogin}>
            <label className="section-label">
              SELECT ACCOUNT TYPE
            </label>

            <div className="account-options">
              {accountTypes.map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    type="button"
                    key={item.name}
                    className={`account-option ${
                      role === item.name ? "selected" : ""
                    }`}
                    onClick={() => changeRole(item.name)}
                  >
                    <span className="account-icon">
                      <Icon size={20} />
                    </span>

                    <strong>{item.name}</strong>
                    <small>{item.note}</small>

                    {role === item.name && (
                      <span className="selected-dot" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="input-group">
              <label htmlFor="email">Email address</label>

              <div className="input-wrap">
                <Mail size={18} />

                <input
                  id="email"
                  type="email"
                  placeholder={selectedRole.emailPlaceholder}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setMessage("");
                  }}
                />
              </div>
            </div>

            <div className="input-group">
              <div className="password-label">
                <label htmlFor="password">Password</label>

                <button
                  type="button"
                  className="forgot-link"
                  onClick={() =>
                    setMessage(
                      "Password recovery will be available after backend integration."
                    )
                  }
                >
                  Forgot password?
                </button>
              </div>

              <div className="input-wrap">
                <LockKeyhole size={18} />

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setMessage("");
                  }}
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
              <span>Sign in as {role}</span>
              <ArrowRight size={18} />
            </button>

            {message && (
              <div className="form-message" role="alert">
                {message}
              </div>
            )}
          </form>

          <div className="form-security">
            <Shield size={15} />
            <span>
              Your information deserves care and privacy.
            </span>
          </div>
        </div>
      </section>

      <footer className="page-footer">
        <span>
          © 2026 IntelliCare Happiness Center · UMT Lahore
        </span>

        <span>Care begins with a conversation.</span>
      </footer>
    </main>
  );
}

function PortalPage({ role }) {
  const navigate = useNavigate();

  const isProfessional = role === "Professional";

  const portalTitle = isProfessional
    ? "Professional Portal"
    : "Admin Dashboard";

  const portalDescription = isProfessional
    ? "Welcome to your professional workspace. Manage your profile and support activities."
    : "Welcome to the IntelliCare administration workspace. Manage platform activities.";

  const portalItems = isProfessional
    ? [
        {
          icon: UserRound,
          title: "My Profile",
          description: "View your professional profile and specialization.",
        },
        {
          icon: CalendarDays,
          title: "Availability",
          description: "Review your availability information.",
        },
        {
          icon: Users,
          title: "Student Support",
          description: "Professional student support workspace.",
        },
        {
          icon: Bell,
          title: "Notifications",
          description: "Stay informed about platform updates.",
        },
      ]
    : [
        {
          icon: Users,
          title: "User Management",
          description: "Manage student and professional accounts.",
        },
        {
          icon: ClipboardList,
          title: "Professional Management",
          description: "Review professional information and profiles.",
        },
        {
          icon: CalendarDays,
          title: "Appointments",
          description: "View and manage appointment activities.",
        },
        {
          icon: Settings,
          title: "Platform Settings",
          description: "Manage platform configuration options.",
        },
      ];

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#f4f7fc",
        fontFamily: "inherit",
        color: "#172b4d",
      }}
    >
      <header
        style={{
          background: "#ffffff",
          padding: "18px 5%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 2px 14px rgba(30, 64, 120, 0.07)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              background: "#eaf1ff",
              color: "#3974d8",
              padding: 11,
              borderRadius: 12,
              display: "flex",
            }}
          >
            <Heart size={24} />
          </div>

          <div>
            <strong style={{ fontSize: 20 }}>IntelliCare</strong>

            <div
              style={{
                fontSize: 10,
                letterSpacing: 2,
                color: "#71819a",
              }}
            >
              HAPPINESS CENTER
            </div>
          </div>
        </div>

        <button
          onClick={() => navigate("/")}
          style={{
            border: "1px solid #dce5f2",
            background: "#ffffff",
            color: "#3b5c8c",
            borderRadius: 9,
            padding: "10px 16px",
            display: "flex",
            alignItems: "center",
            gap: 8,
            cursor: "pointer",
          }}
        >
          <LogOut size={17} />
          Back to Login
        </button>
      </header>

      <section
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "55px 24px",
        }}
      >
        <div
          style={{
            background: "linear-gradient(120deg, #2459a8, #4388df)",
            borderRadius: 20,
            padding: "38px 36px",
            color: "#ffffff",
            marginBottom: 35,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 9,
              fontSize: 13,
              marginBottom: 15,
              opacity: 0.9,
            }}
          >
            {isProfessional ? (
              <BriefcaseBusiness size={18} />
            ) : (
              <ShieldCheck size={18} />
            )}

            {isProfessional
              ? "PROFESSIONAL WORKSPACE"
              : "ADMINISTRATION"}
          </div>

          <h1 style={{ fontSize: 32, margin: "0 0 12px" }}>
            {portalTitle}
          </h1>

          <p
            style={{
              maxWidth: 650,
              lineHeight: 1.7,
              margin: 0,
              opacity: 0.92,
            }}
          >
            {portalDescription}
          </p>
        </div>

        <div style={{ marginBottom: 25 }}>
          <h2 style={{ fontSize: 23, marginBottom: 7 }}>
            Workspace Overview
          </h2>

          <p style={{ color: "#71819a", margin: 0 }}>
            Select a section to explore your workspace.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: 20,
          }}
        >
          {portalItems.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                onClick={
                  isProfessional && item.title === "My Profile"
                    ? () => navigate("/professional-profile")
                    : undefined
                }
                style={{
                  cursor:
                    isProfessional && item.title === "My Profile"
                      ? "pointer"
                      : "default",
                  background: "#ffffff",
                  padding: 25,
                  borderRadius: 16,
                  border: "1px solid #e7edf6",
                  boxShadow: "0 5px 18px rgba(30, 64, 120, 0.04)",
                }}
              >
                <div
                  style={{
                    background: "#edf3ff",
                    color: "#3974d8",
                    height: 46,
                    width: 46,
                    borderRadius: 12,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 18,
                  }}
                >
                  <Icon size={22} />
                </div>

                <h3 style={{ margin: "0 0 9px", fontSize: 18 }}>
                  {item.title}
                </h3>

                <p
                  style={{
                    color: "#71819a",
                    fontSize: 14,
                    lineHeight: 1.6,
                    minHeight: 45,
                  }}
                >
                  {item.description}
                </p>

                <span
                  style={{
                    color: "#3974d8",
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                >
                  Workspace section
                </span>
              </article>
            );
          })}
        </div>

        <div
          style={{
            marginTop: 30,
            padding: 18,
            background: "#eaf2ff",
            borderRadius: 12,
            color: "#42618d",
            fontSize: 13,
            lineHeight: 1.6,
          }}
        >
          <ShieldCheck
            size={17}
            style={{ verticalAlign: "middle", marginRight: 8 }}
          />

          Frontend demonstration: account authentication and portal data
          will be connected to the backend in a later development phase.
        </div>
      </section>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />

        <Route
          path="/professional-login"
          element={<ProfessionalLogin />}
        />

        <Route
          path="/student-dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/chatbot"
          element={<Chatbot />}
        />

        <Route
          path="/professionals"
          element={<Professionals />}
        />

        <Route
          path="/professional-dashboard"
          element={<PortalPage role="Professional" />}
        />

        <Route
          path="/professional-profile"
          element={<ProfessionalProfile />}
        />

        <Route
          path="/admin-dashboard"
          element={<PortalPage role="Admin" />}
        />

        <Route path="*" element={<LoginPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;