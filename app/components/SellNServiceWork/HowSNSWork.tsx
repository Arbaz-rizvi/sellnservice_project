import React from "react";
import "./sns.scss";
import Image from "next/image";

// interface SNSProps {
//   id: number;
//   title: string;
//   imgSrc: string;
//   body: string;
// }
export const HowSNSWork = () => {
  // const snsData: SNSProps[] = [
  //   {
  //     id: 1,
  //     imgSrc: "/images/phone-price.png", // Replace with actual image path
  //     title: "Check Price",
  //     body: "Select your device & tell us about its current condition, and our advanced AI tech will tailor make the perfect price for you.",
  //   },
  //   {
  //     id: 2,
  //     imgSrc: "/images/deliveryboy.png", // Replace with actual image path
  //     title: "Schedule Pickup",
  //     body: "Book a free pickup from your home or work at a time slot that best suits your convenience.",
  //   },
  //   {
  //     id: 3,
  //     imgSrc: "/images/money.png", // Replace with actual image path
  //     title: "Get Paid",
  //     body: "Did we mention you get paid as soon as our executive picks up your device? It's instant payment all the way!",
  //   },
  // ];

  return (
    <div className="sns-container">
      <div className="sns-work-container">
        <h2 className="heading">
          How SellnService <span>Works</span>
        </h2>
        <div className="sns-items">
          <div className="parent">
            <div className="card">
              <div className="content-box">
                <span className="card-title">Determine the value</span>
                <p className="card-content">
                  Select your device and describe its current condition—our
                  advanced AI technology will generate the perfect price just
                  for you!
                </p>
              </div>
              <div className="date-box">
                <Image
                  src="/images/checkbox.png"
                  alt="{item.title}"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                  className="service-image"
                />
              </div>
            </div>
          </div>

          <div className="parent">
            <div className="card">
              <div className="content-box">
                <span className="card-title">Pickup Scheduling</span>
                <p className="card-content">
                  Schedule a free pickup from your home or workplace at a time
                  that suits you best.
                </p>
              </div>
              <div className="date-box">
                <Image
                  src="/images/Pickup Scheduling (1) (1).webp"
                  alt="{item.title}"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                  className="service-image"
                />
              </div>
            </div>
          </div>

          <div className="parent">
            <div className="card">
              <div className="content-box">
                <span className="card-title">One-Tap Payment</span>
                <p className="card-content">
                  Enjoy safe and quick payment after the pickup of your device.
                </p>
              </div>
              <div className="date-box">
                <Image
                  src="/images/phone-wallet.webp"
                  alt="{item.title}"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                  className="service-image"
                />
              </div>
            </div>
          </div>
        </div>

        {/* <div className="sns-items">
          {snsData.map((item: SNSProps) => (
            <div key={item.id} className="sns-item">
              <div className="sns-image-container">
                <Image
                  src={item.imgSrc}
                  alt={item.title}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                  className="service-image"
                />
              </div>

              <h2>{item.title}</h2>
              <p>{item.body}</p>
            </div>
          ))}
        </div> */}
      </div>
    </div>
  );
};
