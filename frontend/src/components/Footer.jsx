import { Link } from "react-router-dom";
import "../styles/footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand */}
        <div>
          <h3 className="footer-brand-title">ProdHouse</h3>
          <p className="footer-brand-description">
            A film and photography production house crafting cinematic stories
            for brands, artists, events, and individuals.
          </p>
        </div>

        {/* Studio */}
        <div>
          <h4 className="footer-heading">Studio</h4>
          <ul className="footer-links">
            <li>
              <Link to="/about" className="footer-link">
                About
              </Link>
            </li>
            <li>
              <Link to="/services" className="footer-link">
                Services
              </Link>
            </li>
            <li>
              <Link to="/catalogue" className="footer-link">
                Catalogue
              </Link>
            </li>
            <li>
              <Link to="/booking" className="footer-link">
                Book a Session
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="footer-heading">Contact</h4>
          <div className="footer-contact">
            <a href="mailto:karanjamikey@gmail.com">
              karanjamikey@gmail.com
            </a>
            <a href="tel:+254794728109">+254 794 728 109</a>
            <span>Nairobi, Kenya</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} ProdHouse. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
