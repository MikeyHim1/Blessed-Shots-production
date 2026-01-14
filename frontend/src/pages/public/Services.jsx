import { Link } from "react-router-dom";
import servicesData from "../../data/servicesData";
//import "../styles/services.css";

const Services = () => {
  return (
    <section className="services">
      <div className="container">
        <header className="services-header">
          <h1>Our Services</h1>
          <p>
            We offer focused creative services built around storytelling,
            visual precision, and cinematic execution.
          </p>
        </header>

        <div className="services-grid">
          {servicesData.map((service) => (
            <div key={service.id} className="service-card">
              <h2>{service.title}</h2>
              <p>{service.shortDescription}</p>

              <Link
                to={`/services/${service.slug}`}
                className="service-link"
              >
                View Service →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
