// frontend/src/pages/public/Catalogue.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listPublishedContent } from "../../services/contentService";

const Catalogue = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;

    async function load() {
      try {
        setLoading(true);
        setError("");
        const result = await listPublishedContent();
        if (alive) setItems(result);
      } catch (err) {
        if (alive) setError(err?.message || "Failed to load catalogue.");
      } finally {
        if (alive) setLoading(false);
      }
    }

    load();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <section className="catalogue">
      <div className="catalogue-container">
        <h1 className="catalogue-title">Catalogue</h1>

        <p className="catalogue-subtitle">
          A curated selection of client work and original productions.
        </p>

        {loading ? (
          <div className="catalogue-subtitle">Loading…</div>
        ) : error ? (
          <div className="catalogue-subtitle" style={{ color: "tomato" }}>
            {error}
          </div>
        ) : (
          <div className="catalogue-grid">
            {items.map((item) => (
              <div key={item.id} className="catalogue-card">
                {/* Thumbnail placeholder */}
                <div className="catalogue-thumb">Media</div>

                <div className="catalogue-body">
                  <span className="catalogue-category">
                    {item.type?.toUpperCase() || "CONTENT"}
                  </span>

                  <h3 className="catalogue-item-title">{item.title}</h3>

                  <p className="catalogue-description">{item.description}</p>

                  <div className="catalogue-footer">
                    <Link to={`/catalogue/${item.slug}`} className="catalogue-link">
                      View Details
                    </Link>

                    {item.access === "PAID" ? (
                      <span className="catalogue-price">KES {item.priceKES}</span>
                    ) : (
                      <span className="catalogue-free">Free</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && !error && items.length === 0 ? (
          <p className="catalogue-subtitle">No published content yet.</p>
        ) : null}
      </div>
    </section>
  );
};

export default Catalogue;
