import { Button } from "../../Components/Button";
import "../../Components/Styles/Careers/Careercta.scss";
const Careercta = () => {
  return (
    <section className="career-cta">
      <h2>Your Seat in the Vanguard Awaits.</h2>
      <p>We are always looking for exceptional talent.</p>
      <Button
      variant="primary"
      >
        Send Your Portfolio
      </Button>
    </section>
  );
};

export default Careercta;