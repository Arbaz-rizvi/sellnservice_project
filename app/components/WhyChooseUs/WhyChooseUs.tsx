import React from "react";
import "./whychooseus.scss";
// import Image from "next/image";
// import { WhyChooseUsData, WhyChooseUsProps } from "@/mock_Data";
// import Image from "next/image";

export const WhyChooseUs = () => {
  return (
    <div className="whychooseus-container">
      <div className="chooseus">
        <div className="choose-title">
          <h2 className="heading">
            Why Choose <span>us?</span>
          </h2>
        </div>
        <div className="choose-container">
          <div className="card">
            <p className="heading1">Hassle-Free Experience</p>

            <span>
              Get an instant quote, schedule a free doorstep pickup, and receive
              instant payment.
            </span>
          </div>

          <div className="card">
            <p className="heading1">Quick Payments</p>

            <span>
              On-the-spot payments via UPI or bank transfer right at the time of
              pickup.
            </span>
          </div>

          <div className="card">
            <p className="heading1">Competitive Prices</p>

            <span>Competitive prices based on real-time market trends.</span>
          </div>

          <div className="card">
            <p className="heading1">Data Privacy Guaranteed</p>

            <span>
              A certified data wipe to ensure your personal information is
              completely erased.
            </span>
          </div>

          <div className="card">
            <p className="heading1">Quick & Reliable Pickup</p>

            <span>
              Picked up within two hours of scheduling, saving you time and
              effort.
            </span>
          </div>

          <div className="card">
            <p className="heading1">Eco-Friendly Mission</p>

            <span>Reduces e-waste and promotes a sustainable future.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
