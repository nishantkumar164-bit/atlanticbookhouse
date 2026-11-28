
import { useState } from "react";
import { MapPin, Mail, Send } from "lucide-react";
import "../styles/Contact.css";

const API_URL =
  "https://zzhcvx7dxb.execute-api.ap-south-1.amazonaws.com/contact";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setStatus({ type: "", message: "" });
    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to submit your enquiry."
        );
      }

      setStatus({
        type: "success",
        message:
          result.message ||
          "Your enquiry has been submitted successfully.",
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact form error:", error);

      setStatus({
        type: "error",
        message:
          error.message ||
          "Something went wrong. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="contact-page">

      {/* HERO */}

      <section className="contact-hero">
        <div className="container">
          <span className="section-eyebrow">
            WE WOULD LOVE TO HEAR FROM YOU
          </span>

          <h1>Get in Touch</h1>

          <p>
            Have a question about our publications,
            academic resources or publishing services?
            Our team would be happy to hear from you.
          </p>
        </div>
      </section>

      {/* CONTACT CONTENT */}

      <section className="contact-section">
        <div className="container">
          <div className="contact-layout">

            {/* CONTACT INFORMATION */}

            <div className="contact-information">

              <span className="section-eyebrow">
                CONTACT INFORMATION
              </span>

              <h2>Let's Start a Conversation</h2>

              <p className="contact-intro">
                Reach out to Studium Press (India) Pvt. Ltd.
                for publication enquiries, academic
                collaborations and general information.
              </p>

              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <MapPin size={22} />
                </div>

                <div>
                  <h3>Our Office</h3>
                  <p>
                    4578, 15/15 A, Ground Floor,
                    Aggarwal Road, Darya Ganj,
                    Near Happy School, Delhi, India.
                  </p>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail-icon">
                  <Mail size={22} />
                </div>

                <div>
                  <h3>Email Address</h3>
                  <p>
                    <a href="mailto:atlanticbooks136@gmail.com">
                      atlanticbooks136@gmail.com
                    </a>
                  </p>
                </div>
              </div>

            </div>

            {/* ENQUIRY FORM */}

            <div className="contact-form-wrapper">

              <span className="section-eyebrow">
                SEND AN ENQUIRY
              </span>

              <h2>Write to Us</h2>

              <p>
                Fill in the details below and our team
                can assist with your enquiry.
              </p>

              <form
                className="contact-form"
                onSubmit={handleSubmit}
              >

                <div className="contact-form-row">

                  <div className="form-group">
                    <label htmlFor="contact-name">
                      Your Name
                    </label>

                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      maxLength={120}
                      autoComplete="name"
                      required
                      disabled={loading}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-email">
                      Email Address
                    </label>

                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                      maxLength={254}
                      autoComplete="email"
                      required
                      disabled={loading}
                    />
                  </div>

                </div>

                <div className="form-group">
                  <label htmlFor="contact-subject">
                    Subject
                  </label>

                  <select
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    disabled={loading}
                  >
                    <option value="" disabled>
                      Select an enquiry type
                    </option>

                    <option value="Publication Enquiry">
                      Publication Enquiry
                    </option>

                    <option value="Author Enquiry">
                      Author Enquiry
                    </option>

                    <option value="Distribution Enquiry">
                      Distribution Enquiry
                    </option>

                    <option value="Academic Collaboration">
                      Academic Collaboration
                    </option>

                    <option value="Other">
                      Other
                    </option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message">
                    Your Message
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={handleChange}
                    maxLength={5000}
                    required
                    disabled={loading}
                  />
                </div>

                {/* SUCCESS / ERROR MESSAGE */}

                {status.message && (
                  <p
                    className={`contact-status ${status.type}`}
                    role="status"
                    aria-live="polite"
                  >
                    {status.message}
                  </p>
                )}

                <button
                  type="submit"
                  className="contact-submit-btn"
                  disabled={loading}
                >
                  {loading ? "Submitting..." : "Submit Enquiry"}
                  <Send size={16} />
                </button>

                <p className="contact-form-note">
                  Your enquiry will be sent directly to our team.
                  We look forward to hearing from you.
                </p>

              </form>

            </div>

          </div>
        </div>
      </section>

    </main>
  );
};

export default Contact;
