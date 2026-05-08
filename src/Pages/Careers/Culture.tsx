import { Trophy } from "lucide-react";
import "../../Components/Styles/Careers/Culture.scss";
import meetingImg from "../../assets/career1.webp";
import buildingImg from "../../assets/career2.webp";

const Culture = () => {
  return (
    <section className="culture">
      
      <div className="culture-header">
        <h2>Our Culture</h2>
        <p>
          We cultivate a space of quiet conversation and serious collaboration.
          Precision is our standard, but the collective is our heartbeat.
        </p>
      </div>

      <div className="culture-grid">
        
        <div className="grid-item large-image">
          <img src={meetingImg} alt="Meeting Room" />
          <div className="overlay-text">The Collective Space</div>
        </div>

        <div className="grid-item text-card">
          <h3>Unrivaled Precision.</h3>
          <p>
            At La Vanguard, we architect not only cases, but the legal 
            strategies that shape institutions. We believe environment 
            shapes excellence.
          </p>

          <div className="avatars">
            <img src="https://i.pravatar.cc/40?img=1" alt="" />
            <img src="https://i.pravatar.cc/40?img=2" alt="" />
            <img src="https://i.pravatar.cc/40?img=3" alt="" />
          </div>
        </div>

        <div className="grid-item small-text">
          <span className="icon"><Trophy /></span>
          <h4>Mindful Practice</h4>
          <p>
            We prioritize focus over frantic motion.
            Our workflow is designed to protect 
            creativity and expand for elite performance.
          </p>
        </div>

        <div className="grid-item small-image">
          <img src={buildingImg} alt="Global Presence" />
          <div className="overlay-text right">Global Presence</div>
        </div>

      </div>
    </section>
  );
};

export default Culture;