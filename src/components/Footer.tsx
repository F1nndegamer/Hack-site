import { NavLink } from "react-router";

export default function Footer() {
  return (
    <hc-footer logo-href="https://hackclub.com">
      <span slot="end" />
      <hc-footer-column heading="THIS SITE">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/perks">Perks</NavLink>
        <NavLink to="/meetings">Meetings</NavLink>
        <NavLink to="/join">Join</NavLink>
      </hc-footer-column>
      <hc-footer-column heading="Hack Club">
        <a href="https://hackclub.com">hackclub.com</a>
        <a href="https://hackclub.com/clubs">Hack Clubs</a>
        <a href="https://slack.hackclub.com">Slack</a>
        <a href="https://hackclub.com/programs">Programs</a>
      </hc-footer-column>
    </hc-footer>
  );
}
