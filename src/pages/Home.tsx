import { NavLink } from "react-router";

type Activity = {
  title: string;
  description: string;
  date?: string;
  href?: string;
};

const Activities: Activity[] = [
  {
    title: "Build sessions",
    description:
      "Bring whatever you are working on! You can also start something new. The club is to help you with any issues you may face :)",
  },
  {
    title: "Beginner workshops",
    description:
      "Short easy projects to gain skills and hopefully be proud of yourself",
  },
  {
    title: "Ship real projects",
    description:
      "Finish something and ship it! You can get gear, snacks or grants for finished projects",
  },
  {
    title: "A massive network",
    description:
      "We are one club in a big network! You can always ask someone in slack!",
  },
];
export default function Home() {
  return (
    <>
      <hc-section>
        <hc-container>
          <hc-kicker>Hack Club</hc-kicker>
          <hc-heading level={1} size="display">
            A place for teen hackers, to build{" "}
            <hc-gradient-text variant="deep">cool things</hc-gradient-text>
          </hc-heading>
          <p className="hc-lead">
            We are the hack club at SVS zeist. Every week we (hopefully) come
            together, and make stuff! This can be a website, a game, a robot or
            anything else. You do not need any experience, seriously! We have
            plenty of people who can help you start from absolutely 0
          </p>
          <div className="hero-buttons">
            <NavLink to="/join">
              <hc-button arrow variant="red">
                Join us!
              </hc-button>
            </NavLink>
            <NavLink to="/projects">
              <hc-button arrow>See what we make</hc-button>
            </NavLink>
          </div>
        </hc-container>
      </hc-section>
      <hc-section>
        <hc-container>
          <hc-heading level={2}>What we do</hc-heading>
          <div className="cards">
            {Activities.map((activity) => (
              <hc-card key={activity.title}>
                <h3>{activity.title}</h3>
                <p>{activity.description}</p>
              </hc-card>
            ))}
          </div>
        </hc-container>
      </hc-section>
      <hc-section>
        <hc-card variant="outline">
          <section className="event-details">
            <hc-card variant="outline">
               <div className="event-details_grid">
                  <div className="event-details_item">
                    <span className="event-details_label">WHEN</span>
                    <h3>To be confirmed</h3>
                    <p>We will see what date works best</p>
                    <hc-badge color="orange">Soon&trade;</hc-badge>
                  </div>
                  <div className="event-details_item">
                    <span className="event-details_label">TIME</span>
                    <h3>After school</h3>
                    <p>Exact time is unconfirmed, it will be about 1.5 hours</p>
                  </div>
                  <div className="event-details_item">
                    <span className="event-details_label">Location</span>
                    <h3>SVS, Zeist</h3>
                    <p>Stichtse Vrije school.</p>
                  </div>
                  <div className="event-details_item">
                    <span className="event-details_label">CLASSROOM</span>
                    <h3>To be announced</h3>
                    <p>We will share the classroom on Slack</p>
                  </div>
               </div>
            </hc-card>
          </section>
        </hc-card>
      </hc-section>
    </>
  );
}