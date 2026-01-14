//import "../styles/about.css";

const About = () => {
  return (
    <section className="about">
      <div className="container">
        {/* Intro */}
        <h1 className="about-heading">
          We create stories
          <br />
          with purpose and precision.
        </h1>

        <p className="about-intro">
          ProdHouse is a film and photography production studio working at the
          intersection of storytelling, craft, and visual restraint. We approach
          every project with a cinematic mindset — intentional, grounded, and
          focused on emotion over excess.
        </p>

        {/* Philosophy */}
        <div className="about-grid">
          <div>
            <h2>Our Approach</h2>
            <p>
              We believe strong visuals begin with clarity. Before the camera
              rolls, we focus on narrative, mood, and intent. Every frame is
              deliberate. Every decision serves the story.
            </p>
          </div>

          <div>
            <h2>How We Work</h2>
            <p>
              From intimate personal projects to large-scale brand productions,
              we operate as both a focused creative partner and a full production
              studio. Scaled to fit the story — never the other way around.
            </p>
          </div>
        </div>

        {/* Positioning */}
        <div className="about-footer">
          <p>
            Based in Masaku and working with clients across disciplines, we
            collaborate with brands, artists, and individuals who value visual
            storytelling that feels honest, cinematic, and enduring.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
