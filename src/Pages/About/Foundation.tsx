import "../../Components/Styles/About/Foundation.scss";

const Foundation = () => {
    return (
        <>
        <section className="foundation-values">
            <h2>Foundation of Excellence</h2>

            <div className="values-grid">
                <div className="value-card">
                    <h3>Legal Expertise</h3>
                    <p>Delivering professional and strategic legal solutions.</p>
                </div>

                <div className="value-card highlight">
                    <h3>Client First</h3>
                    <p>We prioritize transparency and client trust above all.</p>
                </div>

                <div className="value-card">
                    <h3>Integrity</h3>
                    <p>Ethical practice and responsible legal representation.</p>
                </div>
            </div>
        </section>
        </>
    )
}

export default Foundation;