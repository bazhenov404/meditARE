import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="navbar__logo">
        medit<em>ARE</em>
      </NavLink>
      <nav className="navbar__links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/meditate">Medita</NavLink>
        <NavLink to="/learn">Impara</NavLink>
      </nav>
    </header>
  );
}