import "../../Components/Styles/About/Abouthero.scss"
import { Button } from "../../Components/Button"
import Nav from "../../Components/Nav";
import Footer from "../../Components/Footer";
import History from "./History";
import Foundation from "./Foundation";
import Leadership from "./Ledership";
import Impact from "./Impact";
import Future from "./Future";

const Abouthero = () => {
    return (
        <>
        <Nav />
        <section className="abouthero">
            <div className="abouthero-content">
                <p className="abouthero-tag">ESTABLISHED 1976</p>
                <h1>Our Legacy of<br /><span className="abouthero-inside">Legal Excellence</span></h1>
                <p className="abouthero-subtitle">
                    For over two decades, VG Nair & Associates has been delivering
                    trusted legal solutions built on integrity and expertise.
                </p>
                <div className="abouthero-buttons">
                    <Button
                    variant="secondary"
                    >
                        Explore Our Practice
                    </Button>
                    <Button 
                    variant="outline"
                    >
                        Contact Us
                    </Button>
                </div>
            </div>
        </section>
        <History />
        <Foundation />
        <Leadership />
        <Impact />
        <Future />
        <Footer />
        </>
    )
}

export default Abouthero;