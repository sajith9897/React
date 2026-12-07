import { NavLink } from "react-router-dom";

function Navbar() {

  return (
    <nav className="nav justify-content-center bg-white shadow-sm p-3">

      <NavLink to="/" className="nav-link" end>
        Home
      </NavLink>

      <NavLink to="/about" className="nav-link">
        About
      </NavLink>

      <NavLink to="/contact" className="nav-link">
        Contact
      </NavLink>

    </nav>
  );
}

export default Navbar;