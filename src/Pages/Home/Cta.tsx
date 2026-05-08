import { Button } from "../../Components/Button";
import Footer from "../../Components/Footer";
import "../../Components/Styles/Home/Cta.scss";

const Cta = () => {
    return (
        <>
            <section className="cta">
                <div className="cta__box">
                    <h2>Secure Your Sovereign Path</h2>
                    <p>
                        Your legal narrative deserves the highest level of scholarship
                        and tactical execution. Speak with our partners today.
                    </p>
                    <Button
                    variant="secondary"
                    >
                        Contact Our Experts
                    </Button>
                </div>
            </section>
            <Footer />
        </>
    )
}

export default Cta;