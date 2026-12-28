export default function Footer() {
  return (
    <hc-footer logo-href="https://hackclub.com">
      <span slot="end" />
      <hc-footer-column heading="THIS SITE">
        <a href="/">Home</a>
        <a href="/projects">Projects</a>
        <a href="/perks">Perks</a>
        <a href="/meetings">Meetings</a>
        <a href="/join">Join</a>
      </hc-footer-column>
      <hc-footer-column heading="Hack Club">
        <a href="https://hackclub.com">hackclub.com</a>
        <a href="https://hackclub.co/clubs">Hack Clubs</a>
        <a href="https://slack.hackclub.com">Slack</a>
        <a href="https://hackclub.com/programs">Programs</a>
      </hc-footer-column>
    </hc-footer>
  );
}
