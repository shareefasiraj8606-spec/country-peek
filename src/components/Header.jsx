import { NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <NavLink to="/" className="header__brand">
        CountryPeek
      </NavLink>

      <nav className="header__nav">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/favourites">Favourites</NavLink>
      </nav>
    </header>
  );
}

export default Header;
