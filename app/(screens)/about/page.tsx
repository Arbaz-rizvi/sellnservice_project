// import { About } from "@/app/components/About/About";
import { About2 } from "@/app/components/About/About2";
import React from "react";

export async function generateMetadata() {
  return {
    title: 'About SellNService – Trusted Device Resale & Repair in India',
    description: 'Learn how SellNService helps you sell and repair phones, laptops, tablets & watches with fair pricing, free pickup and secure payouts across India.',
    alternates: {
      canonical: "https://www.sellnservice.com/about",
    },
  };
}

const AboutPage = () => {
  return (
    <div>
      <About2 />
    </div>
  );
};

export default AboutPage;
