"use client";

import React from "react";
import "./footer.scss";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagramSquare, faLinkedin, faSquareFacebook, faSquareXTwitter, faYoutube } from "@fortawesome/free-brands-svg-icons";
import { useSiteSettings } from "@/context/SiteSettingsContext";


// Static contact info - no API dependency
const STATIC_CONTACT = {
  enquiryEmail: "info@sellnservice.com",
  supportEmail: "support@sellnservice.com",
  mobile: "+91 9810314831",
  repairMobile: "+91 9999943433",
  address: "115, 1st Floor, DLF Prime Tower, Okhla Phase 1, New Delhi - 110020",
};

export const Footer = () => {
  const { settings } = useSiteSettings();
  
  // Use static contact info (no API dependency for contact details)
  const contactInfo = STATIC_CONTACT;

  const currentYear = new Date().getFullYear();
  return (
      <div>
        <footer className="footer-container">
          <div className="footer-inner">
            {/* Logo Column */}
            <div className="footer-column logo-column">
              <div className="footer-logo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/sns-lg.webp" alt="SellNService" className="footer-logo-image" />
              </div>
              <p className="footer-tagline">
                Premium gadget buyback and repair services. The trusted choice for sustainable tech solutions.
              </p>
              <div className="social-icons">
                {settings?.facebook && (
                  <a href={settings.facebook} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook">
                    <FontAwesomeIcon icon={faSquareFacebook} />
                  </a>
                )}
                {settings?.twitter && (
                  <a href={settings.twitter} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Twitter">
                    <FontAwesomeIcon icon={faSquareXTwitter} />
                  </a>
                )}
                {settings?.instagram && (
                  <a href={settings.instagram} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
                    <FontAwesomeIcon icon={faInstagramSquare} />
                  </a>
                )}
                {settings?.linkedIn && (
                  <a href={settings.linkedIn} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
                    <FontAwesomeIcon icon={faLinkedin} />
                  </a>
                )}
                {settings?.youtube && (
                  <a href={settings.youtube} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="YouTube">
                    <FontAwesomeIcon icon={faYoutube} />
                  </a>
                )}
              </div>
            </div>

            {/* Company Links Column */}
            <div className="footer-column">
              <h4 className="footer-heading">Company</h4>
              <ul className="footer-links">
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="/contact-us">Contact Us</Link></li>
                <li><Link href="/report-form">Customer Feedback</Link></li>
              </ul>
            </div>

            {/* Legal Column */}
            <div className="footer-column">
              <h4 className="footer-heading">Legal</h4>
              <ul className="footer-links">
                <li><Link href="/privacy-policy">Privacy Policy</Link></li>
                <li><Link href="/terms-conditions">Terms and Condition</Link></li>
                {/* <li><Link href="/refund-cancellation">Refund and Cancellation</Link></li> */}
                <li><Link href="/cookies-policy">Cookies Policy</Link></li>
              </ul>
            </div>

            {/* Contact Column */}
            <div className="footer-column contact-column">
              <h4 className="footer-heading">Contact Us</h4>
              <ul className="footer-contact-list">
                <li>
                  <span className="contact-label">Enquiry:</span>
                  <a href={`mailto:${contactInfo.enquiryEmail}`}>{contactInfo.enquiryEmail}</a>
                </li>
                <li>
                  <span className="contact-label">Support:</span>
                  <a href={`mailto:${contactInfo.supportEmail}`}>{contactInfo.supportEmail}</a>
                </li>
                <li>
                  <span className="contact-label">Call Us At:</span>
                  <a href={`tel:${contactInfo.mobile}`}>{contactInfo.mobile}</a>
                </li>
                <li>
                  <span className="contact-label">Call for Repair:</span>
                   <a href={`tel:${contactInfo.repairMobile}`}>{contactInfo.repairMobile}</a>
                </li>
                <li className="contact-label">
                  <span className="contact-label">Address:</span>
                  <span className="address-text">{contactInfo.address}</span>
                </li>
              </ul>
            </div>
          </div>
        </footer>
        <div className="copyright-bar">
          <p>Copyright &copy; {currentYear} SellNService.com | All rights reserved</p>
        </div>
      </div>
  );
};