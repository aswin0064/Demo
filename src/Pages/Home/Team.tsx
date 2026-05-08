import "../../Components/Styles/Home/Team.scss";
import team from "../../assets/test.webp"
import Internship from "./Internship";

const seniors = [
  {
    name: "Adv. Shri. V. N. Gopalakrishnan Nair",
    role: "Senior Partner",
    img: team,
    desc: "With over four decades of practice, he serves as the pillar of the firm’s civil and appellate expertise.",
  },
  {
    name: "Adv. Varun Gopalakrishnan Nair",
    role: "Managing Partner",
    img: team,
    desc: "Driving the firm into contemporary strategy, blending litigation, corporate advisory, and technology law.",
  },
];

const associates = [
  { name: "Adv. V. Sivakumarr", img: team },
  { name: "Adv.M.S.Udayakumar", img: team },
  { name: "Adv. Sanoj S.S.", img: team },
  { name: "Mr Abhilash P.V.", img: team },
];

const Team = () => {
  return (
    <>
    <section className="team">
      <div className="team__container">

        <h2 className="team__title">The Guardians of VG Nair</h2>

        <div className="team__seniors">
          {seniors.map((person, index) => (
            <div key={index} className="senior-card">
              <img src={person.img} alt={person.name} />
              <div className="senior-card__content">
                <h3>{person.name}</h3>
                <span className="role">{person.role}</span>
                <p>{person.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <h3 className="team__associate-title">Associate Advocates</h3>

        <div className="team__associates">
          {associates.map((person, index) => (
            <div key={index} className="associate-card">
              <img src={person.img} alt={person.name} />
              <p>{person.name}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
    <Internship />
    </>
  );
};

export default Team;