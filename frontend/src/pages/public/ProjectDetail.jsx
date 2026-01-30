// frontend/src/pages/public/ProjectDetail.jsx
import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { getPublishedContentBySlug } from "../../services/contentService";

const ProjectDetail = () => {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);

  // Prevent background scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [open]);

  useEffect(() => {
    let alive = true;

    async function load() {
      try {
        setLoading(true);
        setError("");
        const item = await getPublishedContentBySlug(slug);
        if (!item) throw new Error("Project not found");
        if (alive) setProject(item);
      } catch (err) {
        if (alive) setError(err?.message || "Failed to load project.");
      } finally {
        if (alive) setLoading(false);
      }
    }

    load();
    return () => {
      alive = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="project-not-found">
        <h2>Loading…</h2>
        <Link to="/catalogue" className="back-button">
          ← Back to Catalogue
        </Link>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="project-not-found">
        <h2>{error || "Project not found"}</h2>
        <Link to="/catalogue" className="back-button">
          ← Back to Catalogue
        </Link>
      </div>
    );
  }

  // MVP media source: prefer videoUrl, else embed Vimeo if vimeoId exists
  const iframeSrc = project.videoUrl
    ? project.videoUrl
    : project.vimeoId
    ? `https://player.vimeo.com/video/${project.vimeoId}`
    : null;

  return (
    <section className="project">
      <div className="project-container">
        {/* Back Button */}
        <Link to="/catalogue" className="back-button">
          ← Back to Catalogue
        </Link>

        <h1 className="project-title">{project.title}</h1>

        <p className="project-description">{project.description}</p>

        {/* Video Preview */}
        <div className="project-preview" onClick={() => iframeSrc && setOpen(true)}>
          {iframeSrc ? "Click to Watch" : "No media attached"}
        </div>

        {/* CTA */}
        <div className="project-actions">
          {project.access === "PAID" ? (
            <button className="project-button-primary">
              Unlock for KES {project.priceKES}
            </button>
          ) : (
            <span className="project-badge">Free to Watch</span>
          )}

          <Link to="/booking" className="project-button-secondary">
            Book a Similar Project
          </Link>
        </div>
      </div>

      {/* MODAL VIDEO PLAYER */}
      {open && iframeSrc && (
        <div className="project-modal">
          <div className="project-modal-content">
            <button className="project-modal-close" onClick={() => setOpen(false)}>
              Close
            </button>

            <iframe src={iframeSrc} title={project.title} allowFullScreen />
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectDetail;
