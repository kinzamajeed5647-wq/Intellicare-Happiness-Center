
import { useNavigate } from "react-router-dom";
import {
  Heart, LayoutDashboard, MessageCircle,
  Users, CalendarDays, Settings, LogOut,
  ArrowRight, Sparkles, BookHeart, Clock
} from "lucide-react";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="dash-logo">
          <div className="logo-icon"><Heart /></div>
          <div>
            <h2>IntelliCare</h2>
            <span>HAPPINESS CENTER</span>
          </div>
        </div>

        <p className="menu-label">MAIN MENU</p>

        <nav>
          <a className="active"><LayoutDashboard /> Dashboard</a>
          <a onClick={() => navigate("/chatbot")}><MessageCircle /> AI Support</a>
          <a onClick={() => navigate("/professionals")}><Users /> Professionals</a>
          <a><CalendarDays /> Appointments</a>
          <a><BookHeart /> Well-being</a>
        </nav>

        <button className="logout" onClick={() => navigate("/")}>
          <LogOut /> Log out
        </button>
      </aside>

      <main className="dashboard-main">
        <header className="dash-header">
          <div>
            <span className="welcome-small">STUDENT PORTAL</span>
            <h1>My Dashboard</h1>
          </div>
          <div className="student-avatar">S</div>
        </header>

        <section className="welcome-card">
          <div>
            <span className="welcome-tag"><Sparkles size={15}/> YOUR WELL-BEING MATTERS</span>
            <h2>Hello, Student! 👋</h2>
            <p>Take a moment for yourself. Your well-being journey starts here.</p>
            <button onClick={() => navigate("/chatbot")}>
              Talk to IntelliCare <ArrowRight size={17}/>
            </button>
          </div>
          <div className="welcome-art"><Heart size={75}/></div>
        </section>

        <h2 className="section-heading">Your Support Services</h2>

        <section className="service-grid">
          <article className="service-card">
            <div className="service-icon purple"><MessageCircle /></div>
            <h3>AI Support</h3>
            <p>Share your concerns and receive supportive guidance.</p>
            <button onClick={() => navigate("/chatbot")}>Start chat <ArrowRight size={15}/></button>
          </article>

          <article className="service-card">
            <div className="service-icon blue"><Users /></div>
            <h3>Find a Professional</h3>
            <p>Explore professionals and their areas of specialization.</p>
            <button onClick={() => navigate("/professionals")}>Explore <ArrowRight size={15}/></button>
          </article>

          <article className="service-card">
            <div className="service-icon green"><CalendarDays /></div>
            <h3>Appointments</h3>
            <p>Keep track of your counselling appointments.</p>
            <button>View appointments <ArrowRight size={15}/></button>
          </article>
        </section>

        <section className="reminder-card">
          <div className="reminder-icon"><Clock /></div>
          <div>
            <h3>A gentle reminder</h3>
            <p>It's okay to ask for help. Taking care of yourself is important.</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
