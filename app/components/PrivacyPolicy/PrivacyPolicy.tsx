import React from "react";
import "./policy.scss";

const PrivacyPolicys = [
  {
    title: "What Data We Collect",
    content: (
      <>
        <p>
          We may collect the following types of information:<br />
          <strong> a. Personal Information:</strong>
          <ul style={{ listStyleType: "disc", paddingLeft: "15px", margin: "0" }}>
            <li style={{ display: "list-item", lineHeight: "1.7" }}>
              Name, phone number, email address
            </li>

            <li style={{ display: "list-item", lineHeight: "1.7" }}>
              Billing/shipping address, PIN code
            </li>

            <li style={{ display: "list-item", lineHeight: "1.7" }}>
              Identity proof (only where legally required)
            </li>
          </ul>
        </p>
        <br />
        <p>
          <strong>b. Sensitive Personal Data:</strong>
          <ul style={{ listStyleType: "disc", paddingLeft: "15px", margin: "0" }}>
            <li style={{ display: "list-item", lineHeight: "1.7" }}>
              Payment information (UPI ID, card/bank details—processed via secure gateways)
            </li>
            <li style={{ display: "list-item", lineHeight: "1.7" }}>
              Login credentials (encrypted)
            </li>
          </ul>
        </p>
        <br />
        <p>
          <strong>c. Technical and Usage Information:</strong>
          <ul style={{ listStyleType: "disc", paddingLeft: "15px", margin: "0" }}>
            <li style={{ display: "list-item", lineHeight: "1.7" }}>
              IP address, browser type, device information            </li>
            <li style={{ display: "list-item", lineHeight: "1.7" }}>
              Page views, app interactions, clickstream data            </li>
          </ul>
        </p>
      </>
    ),
  },
  {
    title: " Legal Basis for Processing",
    content: (
      <div className="cookie-types">
        <p>
          We process your data only when one or more of the following apply:<br />

          <ul style={{ listStyleType: "disc", paddingLeft: "15px", margin: "0" }}>
            <li style={{ display: "list-item", lineHeight: "1.7" }}>
              Performance of a contract (e.g., completing your order)
            </li>
            <li style={{ display: "list-item", lineHeight: "1.7" }}>
              Your explicit consent
            </li>
            <li style={{ display: "list-item", lineHeight: "1.7" }}>
              Compliance with legal obligations
            </li>
            <li style={{ display: "list-item", lineHeight: "1.7" }}>
              Legitimate interest (e.g., fraud detection, customer support)
            </li>
          </ul>
        </p>

      </div>
    ),
  },
  {
    title: "How We Use Your Information",
    content: (
      <>
        <p>
          Your data is used for:
          <ul style={{ listStyleType: "disc", paddingLeft: "15px", margin: "0" }}>
            <li style={{ display: "list-item", lineHeight: "1.7" }}>
              Fulfilling and delivering orders
            </li>
            <li style={{ display: "list-item", lineHeight: "1.7" }}>
              Customer support and grievance resolution
            </li>
            <li style={{ display: "list-item", lineHeight: "1.7" }}>
              Sending service updates and offers (with consent)
            </li>
            <li style={{ display: "list-item", lineHeight: "1.7" }}>
              Detecting and preventing fraud or abuse
            </li>
            <li style={{ display: "list-item", lineHeight: "1.7" }}>
              Complying with applicable laws
            </li>
          </ul>
        </p>
      </>

    ),
  },
  {
    title: "Sharing of Your Information",
    content: (
      <>
        <p>
          We may share your data only with:<br />
          <strong> a. Trusted third parties, such as:</strong>
          <ul style={{ listStyleType: "disc", paddingLeft: "15px", margin: "0" }}>
            <li style={{ display: "list-item", lineHeight: "1.7" }}>
              Payment processors
            </li>
            <li style={{ display: "list-item", lineHeight: "1.7" }}>
              Logistics and delivery partners
            </li>
            <li style={{ display: "list-item", lineHeight: "1.7" }}>
              Web hosting and analytics providers
            </li>
            <li style={{ display: "list-item", lineHeight: "1.7" }}>
              SMS/email communication partners
            </li>
          </ul>
          <br />
          <strong> b. Government Authorities:</strong>
          <ul style={{ listStyleType: "disc", paddingLeft: "15px", margin: "0" }}>
            <li style={{ display: "list-item", lineHeight: "1.7" }}>
              Only when required by law, court order, or regulatory direction.
            </li>
          </ul>
        </p>
      </>

    ),
  },
  {
    title: "Retention of Data",
    content: (
      <p>
        We retain your data:
        <ul style={{ listStyleType: "disc", paddingLeft: "15px", margin: "0" }}>
          <li style={{ display: "list-item", lineHeight: "1.7" }}>
            As long as your account is active
          </li>
          <li style={{ display: "list-item", lineHeight: "1.7" }}>
            As required for legal tax,
          </li>
          <li style={{ display: "list-item", lineHeight: "1.7" }}>
            Or accounting purposes.
          </li>
          <li style={{ display: "list-item", lineHeight: "1.7" }}>
            Or until you request deletion (subject to legal obligations)
          </li>
        </ul>
      </p>
    ),
  },
  {
    title: "Your Rights Under Indian Lawg",
    content: (
      <p>
        As per the DPDP Act, 2023, you have:
        <ul style={{ listStyleType: "disc", paddingLeft: "15px", margin: "0" }}>
          <li style={{ display: "list-item", lineHeight: "1.7" }}>
            Right to Access
          </li>
          <li style={{ display: "list-item", lineHeight: "1.7" }}>
            Right to Correction
          </li>
          <li style={{ display: "list-item", lineHeight: "1.7" }}>
            Right to Erasure
          </li>
          <li style={{ display: "list-item", lineHeight: "1.7" }}>
            Right to Withdraw Consent
          </li>
          <li style={{ display: "list-item", lineHeight: "1.7" }}>
            Right to Grievance Redressal
          </li>
        </ul>
      </p>
    ),
  },

  {
    title: "Data Security",
    content: (
      <p>
        We use industry-standard encryption (SSL/TLS), ISO/IEC 27001-compliant infrastructure, firewalls, and strict access controls.
      </p>
    ),
  },

  {
    title: "Children's Privacy",
    content: (
      <p>
        We do not knowingly collect data from individuals under the age of 18. If you are a parent or guardian and believe your child has shared data with us without consent, please contact us.
      </p>
    ),
  },

  {
    title: "Grievance Officer",
    content: (
      <p>
        <ul style={{ listStyleType: "disc", paddingLeft: "15px", margin: "0" }}>
          <li style={{ display: "list-item", lineHeight: "1.7" }}>
            Grievance Officer: Avsar Hussain
          </li>
          <li style={{ display: "list-item", lineHeight: "1.7" }}>
            Email: support@sellnservice.in
          </li>
          <li style={{ display: "list-item", lineHeight: "1.7" }}>
            Phone: +91-9810744383
          </li>
          <li style={{ display: "list-item", lineHeight: "1.7" }}>
            Response Time: Within 15 working days
          </li>
          <li style={{ display: "list-item", lineHeight: "1.7" }}>
            Address: SellNService, 115, 1st Floor, DLF Prime Towers, Mata Mohalla, Pocket F, Okhla Phase I, Okhla Industrial Estate, New Delhi-110020
          </li>
        </ul>
      </p>
    ),
  },

  {
    title: "Updates to this Policy",
    content: (
      <p>
        We may update this policy. Updated versions will be posted here.</p>
    ),
  },

];

export const PrivacyPolicy = async () => {
  return (
    <main className="privacy-policy-container">
      <header className="privacy-policy-header">
        <h1>
          Privacy Policy <span>for SellNService</span>
        </h1>
        <p className="effective-date">
          Effective from: 28 July 2025
        </p>
      </header>
      <article className="privacy-policy">
        <section className="privacy-policy-overview">
          <h2>Overview</h2>
          <p>
            This Privacy Policy describes how “SellNService,” a business operated by BuyBacKart E Waste Solution Pvt Ltd.,
            with its registered office at 115, 1st Floor, DLF Prime Towers, Mata Mohalla, Pocket F, Okhla Phase I, Okhla
            Industrial Estate, New Delhi-110020, India (&quot;SellNService,&quot; &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;), collects, uses, discloses,
            and protects the personal information of users (&quot;you&quot; or &quot;user&quot;) through our website, mobile application, and related services.
          </p>
        </section>
        <div className="privacy-policy-sections">
          {PrivacyPolicys.map((section, index) => (
            <section className="privacy-policy-section" key={section.title}>
              <div className="privacy-policy-number">{index + 1}</div>
              <div className="privacy-policy-section-content">
                <h4>{section.title}</h4>
                {section.content}
              </div>
            </section>
          ))}
        </div>
        <footer className="privacy-policy-footer">
          Last Updated: 28 July 2025
        </footer>
      </article>
    </main>
  );
};