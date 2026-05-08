import { Button } from "../../Components/Button";
import Nav from "../../Components/Nav";
import "../../Components/Styles/Home/Hero.scss"
import Practice from "./Practice";

const Hero = () => {
    return (
        <>
        <Nav />
        <section className="hero">
            <div className="hero-content">
                <p className="hero-tag">EST. 1976 — TRUSTED LEGAL EXPERTISE</p>
                <h1>Where Authority<br /><span className="inside">Meets Integrity</span></h1>
                <p className="subtitle">
                    Providing trusted legal representation in Trivandrum with expertise in
                    civil, family, property, and corporate law.
                </p>
                <div className="hero-buttons">
                    <Button 
                    variant="secondary"
                    >
                        Request Consultation
                    </Button>
                    <Button 
                    variant="outline"
                    >
                        View Practice Areas
                    </Button>
                </div>
            </div>
        </section>
        <Practice />
        </>
    )
}

export default Hero;