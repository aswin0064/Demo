import "../../Components/Styles/Home/Practice.scss";
import { useEffect, useRef, useState } from "react";
import Team from "./Team";

const practice = [
  {
    id: "01",
    title: "Criminal Litigation",
    desc: "Specializing in white-collar offenses, complex investigations, and appellate challenges within the High Court framework.",
    dark: true,
  },
  {
    id: "02",
    title: "Corporate & Commercial",
    desc: "Strategic advisory for mergers, acquisitions, and regulatory compliance for industry leaders across Kerala."
  },
  {
    id: "03",
    title: "Family & Matrimonial",
    desc: "Divorce, separation, and sensitive legal mediation for evolving private matters.",
    dark: true,
  },
  {
    id: "04",
    title: "Intellectual Property",
    desc: "Protecting innovation and enforcing rights in commercial and digital domains.",
  },
  {
    id: "05",
    title: "Real Estate & Property",
    desc: "Securing land and estate transactions with structured compliance and due diligence.",
  },
];

const Practice = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect(); 
      }
    },
    { threshold: 0.2 }
  );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
    <section 
     className={`practice ${visible ? "show" : ""}`}
     ref={sectionRef}
     >
      <div className="practice-container">
        <h2 className="practice__title">Strategic Domains</h2>
        <p className="practice__subtitle">
          Our practice is built on specialized precision. We don't just
          practice law; we architect victories through meticulous scholarship
          and aggressive advocacy.
        </p>

        <div className="practice__grid">
          {practice.map((item, index) => {
            const cardClass = `practice-card ${
              item.dark ? "practice-card--dark" : ""
            }`;

            return (
            <div
              key={item.id}
              className={cardClass}
              style={{ "--i": index } as React.CSSProperties}
            >
              <span className="practice-card__id">{item.id}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          )})}
        </div>
      </div>
    </section>
    <Team />
    </>
  );
};

export default Practice;