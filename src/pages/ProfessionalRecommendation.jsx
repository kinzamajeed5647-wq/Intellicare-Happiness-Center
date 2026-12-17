
import { useMemo, useState } from "react";
import {
  Sparkles,
  Brain,
  GraduationCap,
  Clock,
} from "lucide-react";

import "./ProfessionalRecommendation.css";

const professionals = [
  {
    id: 1,
    name: "Dr. Sarah Ahmed",
    title: "Clinical Psychologist",
    qualification: "PhD in Clinical Psychology",
    experience: "8 years experience",
    initials: "SA",
    color: "purple",
    specializations: ["Stress & Anxiety", "Academic Pressure"],
  },
  {
    id: 2,
    name: "Dr. Ayesha Khan",
    title: "Counselling Psychologist",
    qualification: "MS in Psychology",
    experience: "6 years experience",
    initials: "AK",
    color: "pink",
    specializations: ["Loneliness", "Relationships"],
  },
  {
    id: 3,
    name: "Dr. Hamza Malik",
    title: "Student Well-being Counsellor",
    qualification: "MS in Clinical Psychology",
    experience: "5 years experience",
    initials: "HM",
    color: "green",
    specializations: ["Motivation", "Academic Pressure"],
  },
  {
    id: 4,
    name: "Dr. Fatima Noor",
    title: "Adjustment & Wellness Counsellor",
    qualification: "MPhil in Psychology",
    experience: "7 years experience",
    initials: "FN",
    color: "orange",
    specializations: ["University Adjustment", "Stress & Anxiety"],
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

function ProfessionalRecommendation({ onViewAvailability }) {
  const [recommendationConcern, setRecommendationConcern] = useState("");

  const recommendedProfessionals = useMemo(() => {
    if (!recommendationConcern) return [];

    return professionals.filter((professional) =>
      professional.specializations.includes(recommendationConcern)
    );
  }, [recommendationConcern]);

  return (
    <section className="recommendation-section">
      <div className="recommendation-heading">
        <div className="recommendation-icon">
          <Sparkles size={25} />
        </div>

        <div>
          <span>SMART PROFESSIONAL MATCHING</span>
          <h2>Find the Right Professional for You</h2>
        </div>
      </div>

      <p className="recommendation-description">
        Select the concern you would like support with. IntelliCare will
        show professionals whose listed specializations match your selection.
      </p>

      <label htmlFor="recommendation-concern">
        What would you like support with?
      </label>

      <div className="recommendation-controls">
        <select
          id="recommendation-concern"
          value={recommendationConcern}
          onChange={(event) => setRecommendationConcern(event.target.value)}
        >
          <option value="">Choose your concern</option>
          {concerns.map((concern) => (
            <option key={concern} value={concern}>
              {concern}
            </option>
          ))}
        </select>

        <button type="button" disabled={!recommendationConcern}>
          <Brain size={19} />
          Find Professionals
        </button>
      </div>

      {recommendationConcern && (
        <>
          <div className="recommendation-notice">
            <strong>Selected concern:</strong> {recommendationConcern}
            <p>
              Matching profiles are displayed below based on their listed
              specializations.
            </p>
          </div>

          <div className="recommended-results">
            <h3>Recommended for You ({recommendedProfessionals.length})</h3>

            {recommendedProfessionals.length > 0 ? (
              <div className="recommended-grid">
                {recommendedProfessionals.map((professional) => (
                  <article className="recommended-card" key={professional.id}>
                    <div className={`professional-avatar ${professional.color}`}>
                      {professional.initials}
                    </div>

                    <h4>{professional.name}</h4>
                    <p>{professional.title}</p>

                    <div className="recommended-detail">
                      <GraduationCap size={17} />
                      {professional.qualification}
                    </div>

                    <div className="recommended-detail">
                      <Clock size={16} />
                      {professional.experience}
                    </div>

                    <div className="recommended-match">
                      Matches: {recommendationConcern}
                    </div>

                    <button
                      type="button"
                      onClick={() => onViewAvailability?.(professional)}
                    >
                      View availability
                    </button>
                  </article>
                ))}
              </div>
            ) : (
              <p>
                No matching professional is currently listed for this concern.
              </p>
            )}
          </div>
        </>
      )}
    </section>
  );
}

export default ProfessionalRecommendation;
