import React from "react";
import "./whychooseus2.scss";
import Image from "next/image";
export const WhyChooseUs2 = () => {
  return (
    <>
      <div className="choose-title">
        <h2 className="head">
          Why Choose Us?
        </h2>
      </div>
      <div className="whychoose-us-container">
        <div className="inner-whychoose-us-container">
          <div className="card-container">
            <div className="number">
              <p style={{ color: " #D2DA61" }}> 01</p>
            </div>
            <div className="title">Hassle-Free Experience</div>
            <div className="text">
             Enjoy quick quotes, secure pickups, and instant payment within 2 hours.
            </div>
            <div className="icon">
              <div className="inner-icon" style={{backgroundColor:"#eaeeba"}}>
                <Image
                  src="/images/body.png"
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                  className="service-image"
                />
              </div>
            </div>
          </div>

          <div className="card-container">
            <div className="number" color="yellow">
              <p style={{ color: " #77B6A5" }}> 02</p>
            </div>
            <div className="title">Instant Pickup & Payout</div>
            <div className="text">
             Skilled Technicians for smooth doorstep pickup with on-time payments.
            </div>
            <div className="icon">
              <div className="inner-icon" style={{backgroundColor:"#d2f9cd"}}>
                <Image
                  src="/images/cash-payment.png"
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                  className="service-image"
                />
              </div>
            </div>{" "}
          </div>

          <div className="card-container">
            <div className="number">
              <p style={{ color: " #D88D78" }}>03</p>
            </div>
            <div className="title">Best Industry Offers</div>
            <div className="text">
              Get the highest bidding value for your device customised just for you.
            </div>
            <div className="icon">
              <div className="inner-icon" style={{backgroundColor:"#ffdad0"}}>
                <Image
                  src="/images/delivery-man.png"
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                  className="service-image"
                />
              </div>
            </div>
          </div>

          <div className="card-container">
            <div className="number" color="yellow">
              <p style={{ color: " rgb(124, 58, 237)" }}>04</p>
            </div>
            <div className="title">Data Privacy Ensured</div>
            <div className="text">
              A certified data wipe by experts ensures personal information erasure on your device.
            </div>
            <div className="icon">
              <div className="inner-icon" style={{backgroundColor:"rgb(223 205 254)"}}>
                <Image
                  src="/images/protection.png"
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                  className="service-image"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};