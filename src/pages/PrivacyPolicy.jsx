
import "../styles/LegalPages.css";

const PrivacyPolicy = () => {
  return (
    <main className="legal-page">
      <section className="legal-hero">
        <div className="container">
          <span className="section-eyebrow">YOUR PRIVACY MATTERS</span>
          <h1>Privacy Policy</h1>
          <p>
            How Studium Press (India) Pvt. Ltd. collects,
            uses and protects your information.
          </p>
        </div>
      </section>

      <section className="legal-content-section">
        <div className="container">
          <article className="legal-content">

            <p className="legal-updated">
              Last Updated: November 28, 2026
            </p>

            <h2>1. Introduction</h2>
            <p>
              Studium Press (India) Pvt. Ltd. ("Studium Press",
              "we", "our" or "us") respects your privacy.
              This Privacy Policy explains how we collect,
              use and protect information when you visit our
              website or contact us through our online enquiry
              form.
            </p>

            <h2>2. Information We Collect</h2>
            <p>
              We may collect the following information when
              you voluntarily submit an enquiry through our
              website:
            </p>
            <ul>
              <li>Your name</li>
              <li>Your email address</li>
              <li>Enquiry subject or category</li>
              <li>Message or other information you provide</li>
            </ul>
            <p>
              Our website hosting and technical infrastructure
              may also process limited technical information
              required to operate and secure the website.
            </p>

            <h2>3. How We Use Your Information</h2>
            <p>
              Information submitted through our contact form
              may be used to:
            </p>
            <ul>
              <li>Respond to publication and book enquiries.</li>
              <li>Respond to author and distribution enquiries.</li>
              <li>Communicate about academic collaborations.</li>
              <li>Provide information about our publishing services.</li>
              <li>Maintain the security and proper functioning
                of our website.</li>
            </ul>

            <h2>4. Contact Form and Email Processing</h2>
            <p>
              When you submit our contact form, the information
              you provide is transmitted through our website
              backend infrastructure using Amazon Web Services
              (AWS).
            </p>
            <p>
              The enquiry is processed using AWS API Gateway,
              AWS Lambda and Amazon Simple Email Service (SES),
              and delivered to our designated business email
              address for handling.
            </p>
            <p>
              Your email address may be used as the reply-to
              address so that our team can respond directly
              to your enquiry.
            </p>

            <h2>5. Cookies and Analytics</h2>
            <p>
              At present, we do not use Google Analytics or
              advertising-tracking tools to monitor visitors
              on this website.
            </p>
            <p>
              If analytics, advertising or other tracking
              technologies are introduced in the future, this
              Privacy Policy will be updated to explain their
              use and any applicable choices available to
              visitors.
            </p>

            <h2>6. Sharing of Information</h2>
            <p>
              We do not sell or rent your personal information.
              Information may be processed by service providers
              involved in hosting, operating and delivering
              our website and enquiry services, including
              infrastructure providers such as Amazon Web
              Services.
            </p>
            <p>
              We may also disclose information where required
              by applicable law or a lawful government request.
            </p>

            <h2>7. Data Security</h2>
            <p>
              We take reasonable technical and organisational
              measures to protect information submitted through
              our website against unauthorised access, misuse,
              alteration or disclosure. However, no method of
              transmission or electronic storage can be
              guaranteed to be completely secure.
            </p>

            <h2>8. Data Retention</h2>
            <p>
              We retain enquiry information for as long as
              reasonably necessary to respond to enquiries,
              maintain relevant business records, resolve
              disputes and meet applicable legal requirements.
            </p>

            <h2>9. Your Privacy Rights</h2>
            <p>
              Subject to applicable law, you may contact us
              to request access to, correction of or deletion
              of personal information you have provided.
              We will consider and respond to such requests
              in accordance with applicable legal requirements.
            </p>

            <h2>10. Third-Party Websites</h2>
            <p>
              Our website may contain links to external
              websites. We are not responsible for the
              privacy practices or content of those websites.
              We encourage visitors to review their respective
              privacy policies.
            </p>

            <h2>11. Children's Privacy</h2>
            <p>
              Our website is intended for general visitors,
              authors, researchers, institutions and other
              interested parties. Please do not submit
              children's personal information through our
              contact form unless there is a lawful reason
              and appropriate authority to do so.
            </p>

            <h2>12. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time
              to time to reflect changes in our website,
              services, technology or applicable legal
              requirements. The updated version will be
              published on this page with a revised date.
            </p>

            <h2>13. Contact Us</h2>
            <p>
              If you have questions or requests relating
              to this Privacy Policy, please contact us:
            </p>

            <div className="legal-contact">
              <strong>Studium Press (India) Pvt. Ltd.</strong>
              <p>
                4578, 15/15 A, Ground Floor, Aggarwal Road,
                Darya Ganj, Near Happy School, Delhi, India.
              </p>
              <p>
                Email:{" "}
                <a href="mailto:atlanticbooks136@gmail.com">
                  atlanticbooks136@gmail.com
                </a>
              </p>
            </div>

          </article>
        </div>
      </section>
    </main>
  );
};

export default PrivacyPolicy;
