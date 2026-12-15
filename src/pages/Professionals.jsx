
import { useMemo, useState } from "react";
import {
  Heart,
  Search,
  Filter,
  GraduationCap,
  Clock,
  CalendarDays,
  ArrowRight,
  Star,
  X,
  UserRound,
  ShieldCheck,
  CheckCircle2,
  Check,
  Sparkles,
  Brain,
  Users,
} from "lucide-react";
import "./Professionals.css";

const professionals = [
  {
    id: 1,
    name: "Dr. Sarah Ahmed",
    title: "Clinical Psychologist",
    qualification: "PhD in Clinical Psychology",
    experience: "8 years experience",
    rating: "4.9",
    initials: "SA",
    color: "purple",
    specializations: ["Stress & Anxiety", "Academic Pressure"],
    days: "Mon – Wed",
    hours: "10:00 AM – 2:00 PM",
    slots: ["10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM"],
  },
  {
    id: 2,
    name: "Dr. Ayesha Khan",
    title: "Counselling Psychologist",
    qualification: "MS in Psychology",
    experience: "6 years experience",
    rating: "4.8",
    initials: "AK",
    color: "pink",
    specializations: ["Loneliness", "Relationships"],
    days: "Tue – Thu",
    hours: "11:00 AM – 3:00 PM",
    slots: ["11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM"],
  },
  {
    id: 3,
    name: "Dr. Hamza Malik",
    title: "Student Well-being Counsellor",
    qualification: "MS in Clinical Psychology",
    experience: "5 years experience",
    rating: "4.9",
    initials: "HM",
    color: "green",
    specializations: ["Motivation", "Academic Pressure"],
    days: "Mon – Fri",
    hours: "9:00 AM – 1:00 PM",
    slots: ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM"],
  },
  {
    id: 4,
    name: "Dr. Fatima Noor",
    title: "Adjustment & Wellness Counsellor",
    qualification: "MPhil in Psychology",
    experience: "7 years experience",
    rating: "4.7",
    initials: "FN",
    color: "orange",
    specializations: ["University Adjustment", "Stress & Anxiety"],
    days: "Wed – Sat",
    hours: "12:00 PM – 4:00 PM",
    slots: ["12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM"],
  },
];

const concerns = [
  "Stress & Anxiety",
  "Academic Pressure",
  "Loneliness",
  "Relationships",
  "Motivation",
  "University Adjustment",
];

function Professionals() {
  const [search, setSearch] = useState("");
  const [selectedConcern, setSelectedConcern] = useState("All concerns");
  const [recommendationConcern, setRecommendationConcern] = useState("");
  const [selectedProfessional, setSelectedProfessional] = useState(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("");

  // Find professionals whose specializations match the selected concern.
  const recommendedProfessionals = useMemo(() => {
    if (!recommendationConcern) return [];

    return professionals.filter((professional) =>
      professional.specializations.includes(recommendationConcern)
    );
  }, [recommendationConcern]);

  // Search and concern filter for the full professional directory.
  const filteredProfessionals = useMemo(() => {
    return professionals.filter((professional) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        professional.name.toLowerCase().includes(searchText) ||
        professional.title.toLowerCase().includes(searchText) ||
        professional.specializations.some((item) =>
          item.toLowerCase().includes(searchText)
        );

      const matchesConcern =
        selectedConcern === "All concerns" ||
        professional.specializations.includes(selectedConcern);

      return matchesSearch && matchesConcern;
    });
  }, [search, selectedConcern]);

  const handleRecommendation = () => {
    if (!recommendationConcern) {
      return;
    }

    setSelectedConcern("All concerns");
    setSearch("");
  };

  const openAvailability = (professional) => {
    setSelectedProfessional(professional);
    setSelectedTimeSlot("");
  };

  const closeAvailability = () => {
    setSelectedProfessional(null);
    setSelectedTimeSlot("");
  };

  return (
    <div className="professionals-page">
      <div className="professionals-container">
        {/* Page banner */}
        <section className="professionals-hero">
          <div className="hero-content">
            <span className="hero-eyebrow">
              <Heart size={21} />
              YOUR SUPPORT NETWORK
            </span>
            <h1>Meet Your Professionals</h1>
            <p>
              Find supportive guidance from professionals according to your
              needs and concerns.
            </p>
          </div>

          <div className="hero-profile-icon">
            <UserRound size={65} strokeWidth={1.7} />
          </div>
        </section>

        {/* Information banner */}
        <section className="support-info">
          <div className="support-icon">
            <ShieldCheck size={34} />
          </div>
          <div>
            <h3>Finding the right support matters</h3>
            <p>
              Explore professional areas of expertise and their available
              consultation timings.
            </p>
          </div>
        </section>

        {/* Professional recommendation */}
        <section
          style={{
            background: "#ffffff",
            border: "1px solid #e5edf4",
            borderRadius: "24px",
            padding: "30px",
            marginBottom: "42px",
            boxShadow: "0 10px 28px rgba(25, 70, 100, 0.045)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginBottom: "10px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                background: "#eaf4fc",
                color: "#2878a8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Sparkles size={25} />
            </div>
            <div>
              <span
                style={{
                  color: "#3984ad",
                  fontSize: "12px",
                  fontWeight: "800",
                  letterSpacing: "1.3px",
                }}
              >
                SMART PROFESSIONAL MATCHING
              </span>
              <h2
                style={{
                  color: "#203e57",
                  fontSize: "25px",
                  margin: "4px 0 0",
                }}
              >
                Find the Right Professional for You
              </h2>
            </div>
          </div>

          <p
            style={{
              color: "#81909e",
              fontSize: "15px",
              lineHeight: "1.6",
              margin: "15px 0 22px",
            }}
          >
            Select the concern you would like support with. IntelliCare will
            show professionals whose listed specializations match your
            selection.
          </p>

          <label
            htmlFor="recommendation-concern"
            style={{
              display: "block",
              color: "#405d73",
              fontSize: "15px",
              fontWeight: "700",
              marginBottom: "10px",
            }}
          >
            What would you like support with?
          </label>

          <div
            style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
            }}
          >
            <select
              id="recommendation-concern"
              value={recommendationConcern}
              onChange={(event) =>
                setRecommendationConcern(event.target.value)
              }
              style={{
                flex: "1 1 250px",
                minHeight: "55px",
                padding: "0 16px",
                border: "1px solid #dce7ef",
                borderRadius: "12px",
                background: "#f8fbfd",
                color: "#35536b",
                fontSize: "15px",
                outline: "none",
              }}
            >
              <option value="">Choose your concern</option>
              {concerns.map((concern) => (
                <option key={concern} value={concern}>
                  {concern}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleRecommendation}
              disabled={!recommendationConcern}
              style={{
                minHeight: "55px",
                padding: "0 24px",
                border: "none",
                borderRadius: "12px",
                background: recommendationConcern ? "#286e9f" : "#a9bdcc",
                color: "#ffffff",
                fontSize: "15px",
                fontWeight: "700",
                cursor: recommendationConcern ? "pointer" : "not-allowed",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "9px",
              }}
            >
              <Brain size={19} />
              Find Professionals
            </button>
          </div>

          {recommendationConcern && (
            <div
              style={{
                marginTop: "22px",
                padding: "16px",
                borderRadius: "13px",
                background: "#f0f7fc",
                color: "#3c7395",
                fontSize: "14px",
                lineHeight: "1.6",
              }}
            >
              <strong>Selected concern:</strong> {recommendationConcern}
              <br />
              Matching profiles are displayed below based on their listed
              specializations.
            </div>
          )}

          {recommendationConcern && (
            <div style={{ marginTop: "25px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "10px",
                  marginBottom: "16px",
                }}
              >
                <h3
                  style={{
                    color: "#203e57",
                    fontSize: "19px",
                    margin: 0,
                  }}
                >
                  Recommended for You
                </h3>
                <span
                  style={{
                    background: "#e5f2fc",
                    color: "#327aa6",
                    borderRadius: "20px",
                    padding: "8px 13px",
                    fontSize: "12px",
                    fontWeight: "800",
                  }}
                >
                  {recommendedProfessionals.length} MATCH
                  {recommendedProfessionals.length === 1 ? "" : "ES"}
                </span>
              </div>

              {recommendedProfessionals.length > 0 ? (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: "15px",
                  }}
                >
                  {recommendedProfessionals.map((professional) => (
                    <div
                      key={professional.id}
                      style={{
                        border: "1px solid #e2edf4",
                        borderRadius: "17px",
                        padding: "18px",
                        background: "#ffffff",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "12px",
                          marginBottom: "14px",
                        }}
                      >
                        <div
                          className={`professional-avatar ${professional.color}`}
                          style={{
                            width: "55px",
                            height: "55px",
                            minWidth: "55px",
                            borderRadius: "15px",
                            fontSize: "17px",
                          }}
                        >
                          {professional.initials}
                        </div>
                        <div>
                          <strong
                            style={{
                              display: "block",
                              color: "#294c66",
                              fontSize: "15px",
                            }}
                          >
                            {professional.name}
                          </strong>
                          <span
                            style={{
                              display: "block",
                              color: "#8293a0",
                              fontSize: "12px",
                              marginTop: "4px",
                            }}
                          >
                            {professional.title}
                          </span>
                        </div>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          color: "#4386a9",
                          fontSize: "13px",
                          marginBottom: "10px",
                        }}
                      >
                        <GraduationCap size={17} />
                        {professional.qualification}
                      </div>

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "6px",
                          color: "#81909e",
                          fontSize: "13px",
                          marginBottom: "15px",
                        }}
                      >
                        <Clock size={16} />
                        {professional.experience}
                      </div>

                      <div
                        style={{
                          background: "#edf5fa",
                          color: "#4e7e9c",
                          padding: "8px 10px",
                          borderRadius: "9px",
                          fontSize: "12px",
                          fontWeight: "700",
                          marginBottom: "15px",
                        }}
                      >
                        Matches: {recommendationConcern}
                      </div>

                      <button
                        type="button"
                        onClick={() => openAvailability(professional)}
                        style={{
                          width: "100%",
                          minHeight: "43px",
                          border: "none",
                          borderRadius: "10px",
                          background: "#286e9f",
                          color: "white",
                          fontWeight: "700",
                          cursor: "pointer",
                        }}
                      >
                        View availability
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p
                  style={{
                    color: "#81909e",
                    background: "#f7fafc",
                    padding: "18px",
                    borderRadius: "12px",
                  }}
                >
                  No matching professional is currently listed for this
                  concern. Please explore all available profiles.
                </p>
              )}
            </div>
          )}
        </section>

        {/* Search and filter */}
        <section className="professional-filters">
          <div className="professional-search">
            <Search size={24} />
            <input
              type="text"
              placeholder="Search by name or specialization..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="professional-select">
            <Filter size={22} />
            <select
              value={selectedConcern}
              onChange={(event) => setSelectedConcern(event.target.value)}
            >
              <option value="All concerns">All concerns</option>
              {concerns.map((concern) => (
                <option key={concern} value={concern}>
                  {concern}
                </option>
              ))}
            </select>
          </div>
        </section>

        {/* Full professional directory */}
        <section className="available-section">
          <div className="available-heading">
            <div>
              <h2>Available Professionals</h2>
              <p>
                {filteredProfessionals.length}{" "}
                {filteredProfessionals.length === 1
                  ? "profile found"
                  : "profiles found"}
              </p>
            </div>
            <span className="demo-label">DEMO PROFILES</span>
          </div>

          {filteredProfessionals.length > 0 ? (
            <div className="professional-grid">
              {filteredProfessionals.map((professional) => (
                <article className="professional-card" key={professional.id}>
                  <div className="professional-card-top">
                    <div
                      className={`professional-avatar ${professional.color}`}
                    >
                      {professional.initials}
                    </div>
                    <div className="professional-rating">
                      <Star size={19} fill="currentColor" />
                      {professional.rating}
                    </div>
                  </div>

                  <h3>{professional.name}</h3>
                  <p className="professional-title">{professional.title}</p>

                  <div className="professional-detail">
                    <GraduationCap size={23} />
                    <span>{professional.qualification}</span>
                  </div>

                  <div className="professional-detail">
                    <Clock size={23} />
                    <span>{professional.experience}</span>
                  </div>

                  <div className="professional-divider" />

                  <h4>Areas of specialization</h4>
                  <div className="specialization-tags">
                    {professional.specializations.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>

                  <div className="professional-availability">
                    <CalendarDays size={24} />
                    <div>
                      <strong>{professional.days}</strong>
                      <span>{professional.hours}</span>
                    </div>
                  </div>

                  <button
                    className="availability-button"
                    onClick={() => openAvailability(professional)}
                  >
                    View availability
                    <ArrowRight size={20} />
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <div className="no-professionals">
              <Search size={35} />
              <h3>No professionals found</h3>
              <p>Try another name or select a different concern.</p>
            </div>
          )}
        </section>

        <div className="demo-disclaimer">
          <ShieldCheck size={19} />
          <span>
            These are sample demonstration profiles, not verified UMT staff
            records.
          </span>
        </div>
      </div>

      {/* Availability modal */}
      {selectedProfessional && (
        <div className="availability-overlay" onClick={closeAvailability}>
          <div
            className="availability-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="availability-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={closeAvailability}
              aria-label="Close availability"
            >
              <X size={23} />
            </button>

            <div className="modal-heading">
              <span className="modal-icon">
                <CalendarDays size={29} />
              </span>
              <div>
                <span className="modal-eyebrow">CONSULTATION DETAILS</span>
                <h2 id="availability-title">Professional Availability</h2>
              </div>
            </div>

            <div className="modal-professional">
              <div
                className={`professional-avatar ${selectedProfessional.color}`}
              >
                {selectedProfessional.initials}
              </div>
              <div>
                <h3>{selectedProfessional.name}</h3>
                <p>{selectedProfessional.title}</p>
                <span>{selectedProfessional.qualification}</span>
              </div>
            </div>

            <div className="modal-info-grid">
              <div className="modal-info-box">
                <CalendarDays size={22} />
                <div>
                  <span>Available days</span>
                  <strong>{selectedProfessional.days}</strong>
                </div>
              </div>

              <div className="modal-info-box">
                <Clock size={22} />
                <div>
                  <span>Consultation hours</span>
                  <strong>{selectedProfessional.hours}</strong>
                </div>
              </div>
            </div>

            <div className="modal-slots-section">
              <h3>Select a time slot</h3>
              <p>Choose one of the sample consultation timings below.</p>

              <div className="time-slots">
                {selectedProfessional.slots.map((slot) => {
                  const isSelected = selectedTimeSlot === slot;

                  return (
                    <button
                      type="button"
                      className={`time-slot ${isSelected ? "selected" : ""}`}
                      key={slot}
                      aria-pressed={isSelected}
                      onClick={() => setSelectedTimeSlot(slot)}
                    >
                      {isSelected ? (
                        <Check size={18} />
                      ) : (
                        <CheckCircle2 size={18} />
                      )}
                      {slot}
                      {isSelected && (
                        <span className="selected-slot-label">Selected</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedTimeSlot && (
              <div className="slot-confirmation" role="status">
                <CheckCircle2 size={21} />
                <div>
                  <strong>Time slot selected!</strong>
                  <span>
                    {selectedTimeSlot} with {selectedProfessional.name}
                  </span>
                </div>
              </div>
            )}

            <div className="modal-note">
              <ShieldCheck size={19} />
              <span>
                Demo selection only. This does not reserve a real appointment
                or confirm professional availability.
              </span>
            </div>

            <div className="modal-actions">
              {selectedTimeSlot && (
                <button
                  className="modal-change-button"
                  onClick={() => setSelectedTimeSlot("")}
                >
                  Change selection
                </button>
              )}
              <button
                className="modal-done-button"
                onClick={closeAvailability}
              >
                {selectedTimeSlot ? "Done" : "Close details"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Professionals;
