import { Button } from "../../Components/Button";
import "../../Components/Styles/Careers/Fellowship.scss";
import fellowshipImg from "../../assets/blog1.webp";

const Fellowship = () => {
  return (
    <section className="fellowship">
      <div className="fellowship-container">
        
        <div className="fellowship-image">
          <img src={fellowshipImg} alt="fellowship Team" />
          <div className="quote-box">
            “Where legacy meets the next generation.”
          </div>
        </div>

        <div className="fellowship-content">
          <p className="small_title">THE SOVEREIGN INTERNSHIP</p>

          <h2>
            Cultivating Global <br /> Sovereignty.
          </h2>

          <p className="description">
            Our internship program is not a conventional one. Selected 
            candidates are embedded within high-stakes cases, mentored 
            by the firm's elite partners, and challenged to contribute 
            to the intellectual core of active knowledge.
          </p>

          <ul className="features">
            <li>Reserved Docket Access</li>
            <li>Research & Case Briefing</li>
            <li>Global Network Placement</li>
          </ul>

          <Button
          variant="secondary"
          >
            Submit Portfolio
          </Button>
        </div>

      </div>
    </section>
  );
};

export default Fellowship;