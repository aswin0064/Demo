import "../../Components/Styles/Careers/Opportunities.scss";

const jobs = [
  {
    id: "01",
    title: "Senior Associate, International Arbitration",
    location: "London · Zurich · Hong Kong",
  },
  {
    id: "02",
    title: "General Counsel, Venture Capital",
    location: "New York · Legal Expert",
  },
  {
    id: "03",
    title: "Executive Director of Operations",
    location: "Remote · Administrative",
  },
  {
    id: "04",
    title: "Legal Paralegal, Intellectual Property",
    location: "Tokyo · Paralegal",
  },
];

const Opportunities = () => {
  return (
    <section className="opportunities">
      <div className="opportunities-header">
        <div>
          <p className="small-title">CAREER OPPORTUNITY</p>
          <h1>Current Opportunities</h1>
        </div>

        <div className="active-count">
          <span>14</span>
          <p>Active Positions</p>
        </div>
      </div>

      <div className="opportunities-list">
        {jobs.map((job) => (
          <div key={job.id} className="opportunities-item">
            <div className="number">{job.id}</div>
            <div className="content">
              <h3>{job.title}</h3>
              <p>{job.location}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Opportunities;