import "../../Components/Styles/About/History.scss";
import test from "../../assets/test.webp"

const History = () => {
    return (
        <>
        <section className="about-history container">
            <div className="history-left">
                <img src={test} alt="Founder" />
            </div>

            <div className="history-right">
                <h2>A Legacy of Legal Excellence</h2>
                <p>
                    VG Nair & Associates was founded with a commitment to justice,
                    transparency, and client-centered advocacy.
                </p>
                <p>
                    From humble beginnings to becoming one of the trusted legal firms
                    in Trivandrum, our journey reflects dedication and professionalism.
                </p>

                <div className="quote-box">
                    "Justice is not just a service — it is our responsibility."
                </div>
            </div>
        </section>
        </>
    )
}

export default History;