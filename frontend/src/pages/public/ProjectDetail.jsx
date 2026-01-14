import { useParams, Link } from "react-router-dom";
import catalogue from "../../data/catalogue";
import { useState, useEffect } from "react";
//import "../styles/projectdetail.css";

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = catalogue.find((item) => item.slug === slug);
  const [open, setOpen] = useState(false);

  // Prevent background scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [open]);

  if (!project) {
    return (
      <div className="project-not-found">
        <h2>Project not found</h2>
        <Link to="/catalogue" className="back-button">
          ← Back to Catalogue
        </Link>
      </div>
    );
  }

  return (
    <section className="project">
      <div className="project-container">
        {/* Back Button */}
        <Link to="/catalogue" className="back-button">
          ← Back to Catalogue
        </Link>

        <h1 className="project-title">{project.title}</h1>

        <p className="project-description">
          {project.description}
        </p>

        {/* Video Preview */}
        <div
          className="project-preview"
          onClick={() => setOpen(true)}
        >
          Click to Watch
        </div>

        {/* CTA */}
        <div className="project-actions">
          {project.access === "paid" ? (
            <button className="project-button-primary">
              Unlock for KES {project.price}
            </button>
          ) : (
            <span className="project-badge">
              Free to Watch
            </span>
          )}

          <Link
            to="/booking"
            className="project-button-secondary"
          >
            Book a Similar Project
          </Link>
        </div>
      </div>

      {/* MODAL VIDEO PLAYER */}
      {open && (
        <div className="project-modal">
          <div className="project-modal-content">
            <button
              className="project-modal-close"
              onClick={() => setOpen(false)}
            >
              Close
            </button>

            <iframe
              src={project.videoUrl}
              title={project.title}
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectDetail;
