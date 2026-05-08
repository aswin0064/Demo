import Nav from "../../Components/Nav";
import Footer from "../../Components/Footer";
import "../../Components/Styles/Services/Servicedetail.scss";
import test3 from "../../assets/test3.webp"
import test4 from "../../assets/test4.webp"
import test5 from "../../assets/test5.webp"
import test6 from "../../assets/test6.webp"
import test8 from "../../assets/test8.webp"
import { Button } from "../../Components/Button";

const Servicedetail = () => {
  return (
    <>
      <Nav />
      <section className="editorial-hero">
        <h1>
          Services
        </h1>
        <p>Insights for the Global Vanguard · Vol. 24</p>
      </section>

      <section className="featured-section">
        <img src={test3} alt="Featured Article" />

        <div className="featured-content">
          <span className="tag">Featured Analysis</span>
          <h2>
            The Future of Maritime Law in Autonomous Shipping
          </h2>
          <p>
            As the high seas transition to unmanned vessels, the legal framework
            of centuries past faces its most significant disruption since the
            invention of the steam engine.
          </p>
          <Button 
          variant="secondary"
          >
            Explore the Brief
          </Button>
        </div>
      </section>

      <section className="insights">
      <h2>Latest Insights</h2>

      <div className="insights-grid">
        <div className="article-cards">
          <div className="article-card">
            <img src={test5} alt="Corporate Governance" />
            <span className="article-card_tag">Corporate Governance</span>
            <h4>Redefining Boardroom Liability in the AI Era</h4>
            <p>
              A deep dive into how executive responsibility is shifting as
              algorithmic decision-making becomes the standard.
            </p>
            <Button
            variant="destructive"
            style={{maxWidth: 150}}
            >
              Read More
            </Button>
          </div>

          <div className="article-card">
            <img src={test4} alt="Litigation" />
            <span className="article-card_tag">Litigation</span>
            <h4>The Silent Shift: Private Arbitration in Sovereign Disputes</h4>
            <p>
              How nations are increasingly turning to confidential chambers to
              settle billion-dollar disputes.
            </p>
            <Button
            variant="destructive"
            style={{maxWidth: 150}}
            >
              Read More
            </Button>
          </div>

          <div className="article-card">
            <img src={test8} alt="Labour Law" />
            <span className="article-card_tag">Labour Law</span>
            <h4>Remote Globalism: The Jurisdictional Nightmare</h4>
            <p>
              Navigating the complexities of employment contracts when your
              workforce spans 40 different tax systems.
            </p>
            <Button
            variant="destructive"
            style={{maxWidth: 150}}
            >
              Read More
            </Button>
          </div>

          <div className="article-card">
            <img src={test6} alt="IP & Tech" />
            <span className="article-card_tag">IP & Tech</span>
            <h4>Quantifying the Abstract: Valuing Intangible Assets</h4>
            <p>
              The methodology behind assessing the monetary value of patents
              and brand equity.
            </p>
            <Button
            variant="destructive"
            style={{maxWidth: 150}}
            >
              Read More
            </Button>
          </div>

        </div>

        <aside className="service-sidebar">
          <h5>Filter by Expertise</h5>
          <ul>
            <li>Maritime Law</li>
            <li>Corporate Governance</li>
            <li>Litigation</li>
            <li>Labour Law</li>
            <li>IP & Tech</li>
          </ul>
        </aside>
      </div>
      </section>

      <section className="editorial-cta">
        <span className="editorial-cta_tag">Join the Circle</span>
        <h2>Intelligence for the Informed Few.</h2>
        <div className="cta-form">
          <input type="email" placeholder="Your Professional Email" />
          <Button 
          type="submit"
          variant="secondary"
          >
            Join Now
          </Button>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Servicedetail;