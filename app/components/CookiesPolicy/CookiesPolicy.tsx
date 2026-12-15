import React from "react";
import "./cookies.scss";

const cookieSections = [
  {
    title: "What Are Cookies?",
    content: (
      <p>
        Cookies are small data files stored on your device to improve website
        functionality, personalisation, and performance.
      </p>
    ),
  },
  {
    title: "Types of Cookies We Use",
    content: (
      <div className="cookie-types">
        <p>
          <strong>Essential Cookies:</strong> Enable secure login, shopping
          cart, and transactions.
        </p>
        <p>
          <strong>Analytics Cookies:</strong> Collect data to improve site
          performance.
        </p>
        <p>
          <strong>Functionality Cookies:</strong> Remember preferences and
          region.
        </p>
        <p>
          <strong>Advertising Cookies:</strong> Show relevant ads, used only
          with consent.
        </p>
      </div>
    ),
  },
  {
    title: "Third-Party Cookies",
    content: (
      <p>
        We may allow third-party services, such as Google Analytics and
        Facebook Pixel, to set cookies for analytics or advertising purposes.
      </p>
    ),
  },
  {
    title: "Your Consent",
    content: (
      <p>
        Upon your first visit, a cookie banner will request your explicit
        consent for non-essential cookies.
      </p>
    ),
  },
  {
    title: "How to Control Cookies",
    content: (
      <p>
        You can manage or delete cookies via your browser settings. Disabling
        certain cookies may impact your experience.
      </p>
    ),
  },
  {
    title: "Updates",
    content: (
      <p>
        We may revise this policy. Updated versions will be published with a
        revised date.
      </p>
    ),
  },
];

export const CookiesPolicy = () => {
  return (
    <main className="cookies-container">
      <header className="cookie-page-header">
        <h1>
          SellNService <span>Cookie Policy</span>
        </h1>

        <p className="cookie-subtitle">
          Learn how we use cookies to improve your experience, personalise
          content and make our services work better for you.
        </p>

        <p className="effective-date">
          Effective from: 28 July 2025
        </p>
      </header>

      <article className="privacy-policy">
        <section className="cookie-overview">
          <h2>Overview</h2>
          <p>
            This Cookie Policy describes how “SellNService,” a business
            operated by BuyBacKart E Waste Solution Pvt Ltd., with its
            registered office at 115, 1st Floor, DLF Prime Towers, Mata
            Mohalla, Pocket F, Okhla Phase I, Okhla Industrial Estate,
            New Delhi-110020, India (“SellNService,” “we,” “our,” or “us”),
            collects, uses, discloses, and protects the personal information
            of users (“you” or “user”) through our website, mobile application,
            and related services.
          </p>
        </section>

        <div className="cookie-sections">
          {cookieSections.map((section, index) => (
            <section className="cookie-section" key={section.title}>
              <div className="cookie-number">{index + 1}</div>

              <div className="cookie-section-content">
                <h4>{section.title}</h4>
                {section.content}
              </div>
            </section>
          ))}
        </div>

        <footer className="cookie-footer">
          Last Updated: 28 July 2025
        </footer>
      </article>
    </main>
  );
};

export default CookiesPolicy;
