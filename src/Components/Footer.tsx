import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import "./Styles/Ui/Footer.scss";


const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">

        <div className="footer__col">
          <h4>VG Nair</h4>
          <p>
            TC. 25/3119, Court View Nagar,<br />
            Vanchiyoor, TVM,<br />
            Kerala - 695035
          </p>
        </div>

        <div className="footer__col">
          <h5>Firm</h5>
          <ul>
            <li>Diversity Policy</li>
            <li>Terms of Service</li>
            <li>Legal Notice</li>
          </ul>
        </div>

        <div className="footer__col">
          <h5>Practice</h5>
          <ul>
            <li>Litigation</li>
            <li>Corporate</li>
            <li>Private Client</li>
          </ul>
        </div>

        <div className="footer__col">
          <h5>Contact</h5>
          <a 
            href="mailto:info@lexvanguard.legal"
            className="footer__email"
          >
            info@lexvanguard.legal
          </a>

          <div className="footer__social">
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="VG Nair LinkedIn"
            >
              <FaLinkedin />
            </a>
            <a
            href="https://www.facebook.com/p/VG-Nair-and-Associates-100084049820058/"
            aria-label="VG Nair facebook"
            target="_blank"
            rel="noopener noreferrer"
            >
              <FaFacebook />
            </a>
            <a
            href="https://www.instagram.com/vgnairandassociates/"
            aria-label="VG Nair instagram"
            target="_blank"
            rel="noopener noreferrer"
            >
              <FaInstagram />
            </a>
          </div>
        </div>

      </div>

      <div className="footer__bottom">
        <p>&copy; {new Date().getFullYear()} VG Nair. All Rights Reserved.</p>
        <span>Architected with precision.</span>
      </div>
    </footer>
  );
};

export default Footer;