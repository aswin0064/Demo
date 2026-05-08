import "../../Components/Styles/Home/Capital.scss";
import Cta from "./Cta";

const Capital = () => {
  return (
    <>
      <section className="capital">
        <div className="capital__container">

          <div className="capital__left">
            <h2>
              The Pre-eminent Choice <br /> in the Capital
            </h2>

            <div className="info-box">
              <h4>48-Year Legacy</h4>
              <p>
                Founded in 1976, our firm has stood as a pillar
                of Trivandrum's legal landscape.
              </p>
            </div>

            <div className="info-box">
              <h4>Strategic Counsel</h4>
              <p>
                Businesses and individuals entrust us to navigate
                complex legal terrains.
              </p>
            </div>
          </div>

          <div className="capital__right">
            <div className="testimonial">
              <p>
                "Lex Vanguard is more than a law firm; it is an institution
                of integrity. Their presence in Trivandrum is defined by
                a commitment to the sovereign archive of justice, ensuring
                every client feels the weight of authority on their side."
              </p>

              <div className="author">
                <div className="avatar"></div>
                <div>
                  <h5>Chief Legal Liaison</h5>
                  <span>Regional Regulatory Authority</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
};

export default Capital;