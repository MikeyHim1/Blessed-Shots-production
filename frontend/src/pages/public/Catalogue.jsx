import { Link } from "react-router-dom";
import catalogue from "../../data/catalogue";
//import "../styles/catalogue.css";

const Catalogue = () => {
  return (
    <section className="catalogue">
      <div className="catalogue-container">
        <h1 className="catalogue-title">Catalogue</h1>

        <p className="catalogue-subtitle">
          A curated selection of client work and original productions.
        </p>

        <div className="catalogue-grid">
          {catalogue.map((item) => (
            <div key={item.id} className="catalogue-card">
              {/* Thumbnail placeholder */}
              <div className="catalogue-thumb">
                Video Thumbnail
              </div>

              <div className="catalogue-body">
                <span className="catalogue-category">
                  {item.category}
                </span>

                <h3 className="catalogue-item-title">
                  {item.title}
                </h3>

                <p className="catalogue-description">
                  {item.description}
                </p>

                <div className="catalogue-footer">
                  <Link
                    to={`/catalogue/${item.slug}`}
                    className="catalogue-link"
                  >
                    View Details
                  </Link>

                  {item.access === "paid" ? (
                    <span className="catalogue-price">
                      KES {item.price}
                    </span>
                  ) : (
                    <span className="catalogue-free">
                      Free
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Catalogue;
