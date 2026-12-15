import { ThankYou } from "@/app/components/ThankYou/ThankYou";
import Script from "next/script";
import React from "react";

export async function generateMetadata() {
  return {
    alternates: {
      canonical: "https://www.sellnservice.com/success",
    },
  };
}

const ThankYouPage = () => {
  return (
    <div className="">
      <ThankYou />

      <Script id="google-conversion" strategy="afterInteractive">
        {`
          gtag('event', 'conversion', {
            'send_to': 'AW-17544297890/JrBvCMu4lo8cEKL74q1B'
          });
        `}
      </Script>
    </div>
  );
};

export default ThankYouPage;
