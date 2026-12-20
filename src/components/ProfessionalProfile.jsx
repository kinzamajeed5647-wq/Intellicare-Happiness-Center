
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Heart,
  ArrowLeft,
  Camera,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  GraduationCap,
  Save,
} from "lucide-react";
import "./ProfessionalProfile.css";

function ProfessionalProfile() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    name: "Dr. Sarah Ahmed",
    email: "sarah.ahmed@umt.edu.pk",
    phone: "",
    specialization: "Student Counselling",
    qualification: "PhD in Psychology",
    experience: "5 Years",
    location: "UMT Lahore",
    bio: "Dedicated professional providing student counselling and emotional well-being support.",
  });

  const [saved, setSaved] = useState(false);

  function handleChange(e) {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
    setSaved(false);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSaved(true);
  }

  return (
    <div className="professional-profile-page">
      <header className="profile-header">
        <button onClick={() => navigate(-1)} className="profile-back">
          <ArrowLeft size={18} /> Back
        </button>

        <div className="profile-brand">
          <Heart size={23} />
          <span>IntelliCare</span>
        </div>
      </header>

      <main className="profile-container">
        <div className="profile-heading">
          <h1>Professional Profile</h1>
          <p>Manage your professional information and profile details.</p>
        </div>

        <section className="profile-card">
          <div className="profile-cover">
            <div className="profile-avatar">
              <span>SA</span>
              <button type="button" className="profile-camera">
                <Camera size={16} />
              </button>
            </div>
          </div>

          <div className="profile-intro">
            <h2>{profile.name}</h2>
            <p>{profile.specialization}</p>
            <span className="profile-status">Verified Professional</span>
          </div>

          <form onSubmit={handleSubmit} className="profile-form">
            <h3>Personal Information</h3>

            <div className="profile-form-grid">
              <div className="profile-field">
                <label>Full Name</label>
                <input
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="profile-field">
                <label>Email Address</label>
                <div className="profile-input-icon">
                  <Mail size={17} />
                  <input
                    type="email"
                    name="email"
                    value={profile.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="profile-field">
                <label>Phone Number</label>
                <div className="profile-input-icon">
                  <Phone size={17} />
                  <input
                    name="phone"
                    placeholder="Enter phone number"
                    value={profile.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="profile-field">
                <label>Specialization</label>
                <input
                  name="specialization"
                  value={profile.specialization}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="profile-field">
                <label>Qualification</label>
                <div className="profile-input-icon">
                  <GraduationCap size={17} />
                  <input
                    name="qualification"
                    value={profile.qualification}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="profile-field">
                <label>Professional Experience</label>
                <div className="profile-input-icon">
                  <Briefcase size={17} />
                  <input
                    name="experience"
                    value={profile.experience}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="profile-field profile-full-width">
                <label>Location</label>
                <div className="profile-input-icon">
                  <MapPin size={17} />
                  <input
                    name="location"
                    value={profile.location}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="profile-field profile-full-width">
                <label>Professional Bio</label>
                <textarea
                  name="bio"
                  rows="5"
                  value={profile.bio}
                  onChange={handleChange}
                  placeholder="Write a short professional introduction..."
                />
              </div>
            </div>

            <div className="profile-actions">
              {saved && (
                <p className="profile-success">
                  Profile information saved successfully!
                </p>
              )}

              <button type="submit" className="profile-save-button">
                <Save size={18} />
                Save Changes
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export default ProfessionalProfile;
