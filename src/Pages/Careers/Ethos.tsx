import "../../Components/Styles/Careers/Ethos.scss"

const Ethos = () => {
  return (
    <section className="career-ethos">
      <div className="ethos-grid">
        <div>
            <h2>The Vanguard Ethos</h2>
            <p>
                Our strength is found in our refusal to compromise. We operate at the intersection of 
                fiduciary acumen and technological foresight.
            </p>
        </div>

        <div className="ethos-grid1">
          <div className="ethos-card">
            <h4>Exclusive</h4>
            <p>
                We demand a standard of work that transcends expectations. Precision is our primary 
                language.
            </p>
          </div>
          <div className="ethos-card">
            <h4>Integrity</h4>
            <p>
                We demand a standard of work that transcends expectations. Precision is our primary 
                language.
            </p>
          </div>
          <div className="ethos-card">
            <h4>Innovative</h4>
            <p>
                We leverage advanced analytics and global networking to create alpha in the legal 
                landscape.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Ethos;