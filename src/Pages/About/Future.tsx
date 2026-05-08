import "../../Components/Styles/About/Future.scss";
import test2 from "../../assets/test2.webp"

const Future = () => {
    return (
        <>
        <section className="about-future container">
            <div className="future-left">
                <h2>The Future of Modern Legal Practice</h2>
                <p>
                    We continue to evolve with modern legal frameworks while staying
                    rooted in strong ethical foundations.
                </p>
            </div>

            <div className="future-right">
                <img src={test2} alt="future image"/>
                <img src={test2} alt="future image"/>
            </div>
        </section>
        </>
    )
}
export default Future;