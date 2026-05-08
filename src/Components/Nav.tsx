import { useState } from "react";
import "./Styles/Ui/Nav.scss";
import { Button } from "./Button";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

const services = [
  "Arbitration",
  "Asset Management",
  "Banking and Finance Law",
  "Business Law",
  "Civil Rights",
  "Constitution",
  "Corporate Governance",
  "Counselling",
  "Divorce and Family Law",
  "Divorce Cases",
  "Due Diligence",
  "Emerging Markets",
  "Environmental Law",
  "Family Counseling",
  "Human Rights Law",
  "Immigration Law",
  "Information Technology",
  "Insurance Laws",
  "Intellectual Property",
  "Labour Law",
  "Legal Counselling",
  "Litigations",
  "Motor Vehicle Cases",
  "Public Interest Litigation",
  "Surrogacy",
  "Tax Laws",
  "Workmen Compensation",
];

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const Nav = () => {
  const [mobileopen, setMobileopen] = useState(false);
  const [mobileServiceOpen, setMobileServiceOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileopen(false);
    setMobileServiceOpen(false);
  };

  return (
    <header className="navbar">
      <div className="logo">VG Nair</div>

      <button
        className="mobile-toggle"
        onClick={() => setMobileopen(!mobileopen)}
        aria-label="Toggle menu"
      >
        {mobileopen ? <X /> : <Menu />}
      </button>

      <div className="nav-right">
        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/aboutus">About Us</Link>

          <div className="dropdown">
            <button
              type="button"
              className="dropdown-title"
              aria-haspopup="true"
              aria-controls="desktop-services-menu"
            >
              Services
            </button>

            <div
              id="desktop-services-menu"
              className="dropdown-menu"
            >
              <div className="dropdown-grid">
                {services.map((service) => (
                  <Link
                    key={service}
                    to={`/services/${slugify(service)}`}
                  >
                    {service}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link to="/blog">Blog</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/contactus">Contact Us</Link>

          <Button variant="primary" size="default">
            Consultation
          </Button>
        </nav>
      </div>

      <div className={`nav-right1 ${mobileopen ? "active" : ""}`}>
        <nav className="nav-links1">
          <Link to="/" onClick={closeMobileMenu}>Home</Link>
          <Link to="/aboutus" onClick={closeMobileMenu}>About Us</Link>

          <div className="dropdown">
            <button
              type="button"
              className="dropdown-title"
              onClick={() => setMobileServiceOpen(!mobileServiceOpen)}
              aria-expanded={mobileServiceOpen}
            >
              Services
            </button>

            {mobileServiceOpen && (
              <div className="dropdown-menu">
                <div className="dropdown-grid">
                  {services.map((service) => (
                    <Link
                      key={service}
                      to={`/services/${slugify(service)}`}
                      onClick={closeMobileMenu}
                    >
                      {service}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link to="/blog" onClick={closeMobileMenu}>Blog</Link>
          <Link to="/careers" onClick={closeMobileMenu}>Careers</Link>
          <Link to="/contactus" onClick={closeMobileMenu}>Contact Us</Link>
        </nav>
      </div>
    </header>
  );
};

export default Nav;