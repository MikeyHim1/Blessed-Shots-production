import { useParams, Link } from "react-router-dom";
import servicesData from "../../data/servicesData";
//import "../../styles/service.css";

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="page">
        <p>Service not found.</p>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-narrow">
        <Link to="/services" className="back-link"> ← Back to Services </Link>

        <h1 className="page-title-lg">{service.title}</h1>

        <p className="card-text">{service.description}</p>

        <div className="list">
          <h2 className="card-title">What’s Included</h2>
          <ul>
            {service.deliverables.map((item, index) => (
              <li key={index}> {item}</li>
            ))}
          </ul>
        </div>

        <div className="actions">
          <Link
            to={`/booking?service=${service.title}`}
            className="btn btn-primary"
          >
            Book This Service
          </Link>

          <a
            href={`https://wa.me/254794728109?text=Hi,%20I%20am%20interested%20in%20${service.title}`}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            WhatsApp Inquiry
          </a>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
