import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header>
      <NavLink to="/">meditARE</NavLink>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/meditate">Medita</NavLink>
        <NavLink to="/learn">Impara</NavLink>
      </nav>
    </header>
  );
}