import "../../Components/Styles/About/Ledership.scss";
import test from "../../assets/test.webp"

const Leadership = () => {
    return (
        <>
        <section className="about-team">
            <h2>Our Leadership</h2>

            <div className="team-grid">
                <div className="team-card">
                    <img src={test} alt="Adv. VG Nair"/>
                    <h4>Adv. VG Nair</h4>
                    <p>Founder & Senior Advocate</p>
                </div>

                <div className="team-card1">
                    <img src={test} alt="Senior Associate"/>
                    <h4>Senior Associate</h4>
                    <p>Corporate Law</p>
                </div>

                <div className="team-card">
                    <img src={test} alt="Legal Consultant"/>
                    <h4>Legal Consultant</h4>
                    <p>Family Law</p>
                </div>

                <div className="team-card1">
                    <img src={test} alt="Advisor"/>
                    <h4>Advisor</h4>
                    <p>Litigation</p>
                </div>
            </div>
        </section>
        </>
    )
}

export default Leadership;