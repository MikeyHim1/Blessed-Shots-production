import { NavLink } from "react-router-dom";
import "../styles/navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <NavLink to="/" className="logo">
          ProdHouse
        </NavLink>

        <div className="nav-links">
          <NavLink to="/about">About</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/catalogue">Catalogue</NavLink>
          <NavLink to="/booking" className="btn-primary">
            Book Now
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
