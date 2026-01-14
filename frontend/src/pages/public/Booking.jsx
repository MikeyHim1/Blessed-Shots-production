import { useState } from "react";
//import "../styles/booking.css";

const Booking = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleEmailSubmit = () => {
    const subject = encodeURIComponent(
      `Project Inquiry — ${form.service || "General"}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}
Email: ${form.email}
Service: ${form.service}

Project Details:
${form.message}`
    );

    window.location.href = `mailto:karanjamikey@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello ProdHouse,

My name is ${form.name}.
I'm interested in ${form.service || "a project"}.

${form.message}`
    );

    window.open(`https://wa.me/254794728109?text=${text}`, "_blank");
  };

  return (
    <section className="booking">
      <div className="booking-container">
        {/* Intro */}
        <h1 className="booking-title">
          Let’s talk about
          <br />
          your project.
        </h1>

        <p className="booking-text">
          Whether you’re planning a film, event, brand campaign, or personal
          story, we take on a limited number of projects to ensure focus and
          quality. Share the details below and we’ll respond promptly.
        </p>

        {/* Form */}
        <div className="booking-form">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />

          <select
            name="service"
            value={form.service}
            onChange={handleChange}
          >
            <option value="">Select a service</option>
            <option>Film Production</option>
            <option>Photography</option>
            <option>Creative Direction</option>
            <option>Event Coverage</option>
            <option>Other</option>
          </select>

          <textarea
            name="message"
            rows="5"
            placeholder="Briefly describe your project, timeline, and expectations."
            value={form.message}
            onChange={handleChange}
          />

          {/* Actions */}
          <div className="booking-actions">
            <button
              onClick={handleEmailSubmit}
              className="booking-btn-primary"
            >
              Send Inquiry
            </button>

            <button
              onClick={handleWhatsApp}
              className="booking-btn-outline"
            >
              WhatsApp Instead
            </button>
          </div>
        </div>

        {/* Note */}
        <div className="booking-note">
          <p>
            We review every inquiry personally. If your project aligns with our
            approach and availability, we’ll be in touch to discuss next steps.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Booking;
