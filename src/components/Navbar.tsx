import { NavLink, useNavigate } from "react-router";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <hc-nav sticky label="SVS Hack Club navigate">
      <NavLink to="/" end>
        Home
      </NavLink>

      <NavLink to="/projects">Projects</NavLink>

      <NavLink to="/meetings">Meetings</NavLink>

      <hc-nav-menu label="Discover">
        <NavLink to="/perks">Perks</NavLink>
        <a href="https://hackclub.com/" target="_blank" rel="noreferrer">
          Hack Club
        </a>
      </hc-nav-menu>
      <hc-button
        slot="cta"
        size="sm"
        variant="primary"
        onClick={() => navigate("/join")}
      >
        Join us :D
      </hc-button>
      <NavLink to="/projects">Projects</NavLink>
    </hc-nav>
  );
}
