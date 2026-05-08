import Careercta from "./Careercta";
import Careerhero from "./Careerhero";
import Culture from "./Culture";
import Ethos from "./Ethos";
import Fellowship from "./Fellowship";
import Opportunities from "./Opportunities";
import Nav from "../../Components/Nav";
import Footer from "../../Components/Footer";

const Careers = () => {
  return (
    <>
    <Nav />
    <div>
      <Careerhero />
      <Ethos />
      <Opportunities />
      <Fellowship />
      <Culture />
      <Careercta />
    </div>
    <Footer />
    </>
  );
};

export default Careers;