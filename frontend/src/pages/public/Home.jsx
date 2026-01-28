import { Link } from "react-router-dom";
import testimonials from "../../data/testimonials";
//import "../styles/Home.css";

import { auth } from "../../services/firebase";

window.__getFirebaseToken = async () => {
  const user = auth.currentUser;
  if (!user) {
    console.log("No user logged in");
    return;
  }
  const token = await user.getIdToken();
  console.log("FIREBASE ID TOKEN:", token);
};


const Home = () => {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-content">
          <h1>
            We Craft <span>Stories</span> Through Film & Photography
          </h1>

          <p>
            A premium production house delivering cinematic visuals for brands,
            artists, events, and personal stories.
          </p>

          <div className="hero-actions">
            <Link to="/catalogue" className="btn-primary">
              View Our Work
            </Link>
            <Link to="/booking" className="btn-outline">
              Book a Session
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section dark">
        <div className="container">
          <h2 className="section-title">What We Do</h2>

          <div className="grid-3">
            <div className="card">
              <h3>Film Production</h3>
              <p>Commercials, documentaries, short films, originals.</p>
            </div>

            <div className="card">
              <h3>Photography</h3>
              <p>Weddings, portraits, brands, lifestyle imagery.</p>
            </div>

            <div className="card">
              <h3>Creative Direction</h3>
              <p>Concepts, storytelling, visual identity.</p>
            </div>

            <div className="card">
              <h3>Event Coverage</h3>
              <p>Weddings, Graduations, Burials, Corporate Events.</p>
            </div>

            <div className="card">
              <h3>Post-Production</h3>
              <p>Video editing, color grading, sound design, delivery.</p>
            </div>

            <div className="card">
              <h3>Content Strategy</h3>
              <p>Campaign planning, brand storytelling, social media content.</p>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section">
        <div className="container testimonials">
          <h2>What Clients Say</h2>

          {testimonials.map((t) => (
            <blockquote key={t.id}>
              “{t.quote}”
              <span>— {t.name}</span>
            </blockquote>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section dark final-cta">
        <h2>Ready to Create Something Powerful?</h2>
        <Link to="/booking" className="btn-primary">
          Start Your Project
        </Link>
      </section>
    </>
  );
};

export default Home;
