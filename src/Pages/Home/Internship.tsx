import { Button } from "../../Components/Button";
import "../../Components/Styles/Home/Internship.scss";
import test10 from "../../assets/test10.webp"
import Capital from "./Capital";

const Internship = () => {
  return (
    <>
    <section className="internship">
      <div className="internship__container">

        <div className="internship__content">
          <span className="tag">FUTURE LEADERS ARCHIVE</span>

          <h2>
            The VG Nair <br />
            Internship Program
          </h2>

          <p className="description">
            We offer a prestigious gateway for law students to immerse
            themselves in high-stakes litigation and strategic advisory.
            Our interns don't just observe—they research, write, and contribute
            to cases that define regional law.
          </p>

          <ul className="features">
            <li>Rigorous Mentorship</li>
            <li>Critical Experience</li>
          </ul>

          <Button
          variant="ghost"
          >
            Apply for Intake 2024
          </Button>
        </div>

        <div className="internship__image">
          <img
            src={test10}
            alt="Internship"
          />

          <div className="floating-card">
            <h3>12</h3>
            <p>Elite Interns Selected Per Intake</p>
          </div>
        </div>

      </div>
    </section>
    <Capital />
    </>
  );
};

export default Internship;