"use client";

import { AccordionHeader } from "@material-tailwind/react";
import { AccordionBody } from "@material-tailwind/react";
import { Accordion } from "@material-tailwind/react";
import React from "react";
import "./faqaccordian.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faChevronUp } from "@fortawesome/free-solid-svg-icons";

interface FaqItem {
  header: string;
  body: string | string[];
}

interface FaQProps {
  categorySlug: string;
}

export const FaqAccordion = ({ categorySlug }: FaQProps) => {
  const [open, setOpen] = React.useState<number | null>(null);

  const handleOpen = (value: number) => setOpen(open === value ? null : value);
  const SafeAccordion = Accordion as unknown as React.FC<
    Partial<React.ComponentProps<typeof Accordion>>
  >;
  const SafeAccordionHeader = AccordionHeader as unknown as React.FC<
    Partial<React.ComponentProps<typeof AccordionHeader>>
  >;

  const faqItems: FaqItem[] = (() => {
    switch (categorySlug) {
      case "sell-phones":
        return [
          {
            header: "What factors affect my phone’s price?",
            body: "The price of a phone is evaluated on factors such as model, storage, condition, and market demand.",
          },
          {
            header: "Are there any hidden charges at the time of pickup?",
            body: "No, we have no hidden charges at the time of pickup. ",
          },
          {
            header: "Do I need any documents to sell my phone?",
            body: "Yes, you are required to show any government ID proof, like AADHAR  or a passport.",
          },
          {
            header: "Do you offer free doorstep pickup?",
            body: "Yes, we offer premium services of free doorstep pickup to all the customers across India.",
          },
          {
            header: "What if I want to cancel pickup after it is scheduled?",
            body: "You can cancel pickup anytime before the sale is finalised. Once the sale is made, the device becomes the property of SellNService.",
          },
          // {
          //   header: "How can I sell my old phone on SellNService?",
          //   body: "You can sell your old phone by selecting the phone model on our website, answering a few questions about its condition, and receiving an instant price estimate. Once confirmed, you can schedule a free pickup.",
          // },
          // {
          //   header: "Can I sell used phones in any condition?",
          //   body: "Yes, you can sell used phones in any condition, whether functional or damaged. We assess all types of old mobiles and offer a fair price based on their condition.",
          // },
          // {
          //   header: "How quickly can I receive payment after selling my phone?",
          //   body: "After verifying the condition of your phone, payment is processed immediately, and you can expect to receive it on the same day.",
          // },
          // {
          //   header: "What phone brands are accepted for selling?",
          //   body: "We accept a wide range of brands including Apple, Samsung, OnePlus, and many others.",
          // },
          // {
          //   header: "Is it safe to sell my used mobile on SellNService?",
          //   body: "Yes, we prioritize the safety and security of your data. We recommend that you back up your data and reset your phone before selling.",
          // },
        ];
      case "sell-tablets":
        return [
          {
            header: "Can I sell a damaged or non-working tablet?",
            body: "Yes, you can sell a damaged tablet, like one with a cracked screen or a repaired battery. However, SellNService does not accept non-working tablets.",
          },
          {
            header: "Can I cancel pickup after contacting the executives?",
            body: "Yes, you can cancel pickup anytime before selling the tablet without any cancellation charges.",
          },
          {
            header: "Will I be paid in cash or online?",
            body: "SellNService ensures a safe payment process via UPI or verified bank transfer to the authorised buyer’s account.",
          },
          {
            header: "Do I need to have tablet accessories for its sale?",
            body: "Yes, tablet accessories are important at the time of selling, as they increase the value of your device.",
          },
          {
            header: "Is my data safe when I sell my tablet?",
            body: "SellNService ensures data is wiped at the time of selling to make sure there is no threat to customers’ data privacy.",
          },
          // {
          //   header: "How can I sell my old tablet on SellNService?",
          //   body: "To sell your old tablet, simply choose the model on our website, answer questions about its condition, and get an instant estimate. After accepting the offer, schedule a free pickup",
          // },
          // {
          //   header: "Do you accept all tablet brands?",
          //   body: "We accept tablets from major brands like Apple, OnePlus, Samsung, etc. Mention your tablet’s details with accurate condition and receive the best offer for it.",
          // },
          // {
          //   header:
          //     "Can I sell used tablets that have screen cracks or other damages?",
          //   body: "Yes, you can sell used tablets with issues such as cracked screens or other damages. Our evaluation will adjust the price according to the condition.",
          // },
          // {
          //   header: "When will I get paid after selling my tablet?",
          //   body: "Payment is processed on the same day of pickup, following an inspection to confirm the tablet's condition.",
          // },
          // {
          //   header: "How do I prepare my tablet before selling?",
          //   body: "We recommend backing up your data and performing a factory reset to remove personal information. Our support team is here to help if you need assistance.",
          // },

        ];
      case "sell-laptops":
        return [
          {
            header: "How can I sell my old laptop on SellNService?",
            body: "To sell your old laptop, choose the brand and model on our website, answer a few condition-related questions, and get an instant estimate. Confirm your offer and schedule a pickup at your convenience.",
          },
          {
            header: "Do you accept all laptop brands?",
            body: "We accept a variety of laptop brands including Apple. Visit our site for a full list of accepted brands.",
          },
          {
            header: "Can I sell used laptops that are damaged or have issues?",
            body: "Yes, you can sell used laptops even if they are damaged or have issues. Our evaluation process will determine the price based on the condition of your device.",
          },
          {
            header: "How fast will I receive payment for my laptop?",
            body: "After inspection and verification, payment is processed instantly and is usually completed within the same day of pickup.",
          },
          {
            header: "What should I do before selling my laptop?",
            body: "Please back up your data, remove any personal files, and reset the laptop to its factory settings to ensure your data security.",
          },
        ];
      case "sell-watches":
        return [
          {
            header: "Can I sell a broken watch?",
            body: "Yes, we do purchase damaged watches, depending on the brand and their resale potential. The price will reflect the condition.",
          },
          {
            header: "Do you accept smartwatches without a charger or a strap?",
            body: "Yes, we accept smartwatches with missing accessories, but it may slightly lower the quote.",
          },
          {
            header: "Which brands of watches do you accept?",
            body: "Currently, SellNService only accepts Apple Watches.",
          },
          {
            header:
              "What if my smartwatch is locked or paired to another device?",
            body: "You’ll need to unpair and reset the smartwatch before sale. Devices still locked to an Apple ID cannot be accepted.",
          },
        ];
      case "repair-phones":
        return [
          {
            header: "How long will the repair take?",
            body: "Repair time depends on the issue. Screen and battery replacements usually take 30 minutes to 2 hours. Complex motherboard repairs take a few days.",
          },
          {
            header: "How much will it cost to repair my phone?",
            body: "Cost varies by model and issue. Common repairs, such as screen or battery replacement, have fixed rates; however, water damage or motherboard issues may require a diagnosis first.",
          },
          {
            header: "Do I need to back up my data before the repair?",
            body: "Yes, it's always recommended to back up your data. While most repairs don’t affect storage, data loss is always a risk.",
          },
          {
            header: "Is water damage repairable?",
            body: "Sometimes, yes. If the internal components haven’t corroded too much, ultrasonic cleaning and repairs may restore the phone.",
          },
          {
            header: "What brands of phones can I get repaired?",
            body: "Currently, we offer repair services for brands including Apple, Samsung, and OnePlus.",
          },
          {
            header: "Write detailed steps on how I can get my phone repaired.",
            body: "Go to the 'Repair Phones' section -> Select your phone brand (like Apple, Samsung, OnePlus, etc.) -> Pick the model and colour of your phone. -> Choose the Type of Repair Needed -> Agree to Terms & Conditions -> Book Your Repair Order -> Add Pickup Address & Schedule Pickup -> Enter Payment Details & Apply Coupons (If Any) -> Review & Confirm Your Order",
          },
        ];
      case "repair-tablets":
        return [

          {
            header: "Do you use genuine spare parts for tablet repair services?",
            body: "Yes, we use 100% genuine spare parts that are sourced from trusted suppliers. This ensures the tablet starts working smoothly and efficiently.",
          },

          {
            header: "Is there any warranty on repair tablet services?",
            body: "Yes, there is a warranty period of 3 months on all the repairs beginning from the date of service. ",
          },

          {
            header: "CCan SellNService fix all kinds of tablet issues?",
            body: "Yes. We mainly cover all the major issues like screen cracks, body dents, microphone/speaker issues, software errors, and battery dysfunctionality. ",
          },

          {
            header: "How much does SellNService evaluate the cost of tablet repair?",
            body: "SellNService asks certain questions based on the device and gives an estimate",
          },

          {
            header: "How long does it take to repair a tablet?",
            body: "Depending on the issue, the time range varies from 24 to 72 hours to repair the tablet. It may also vary from one location to another based on spare parts availability.",
          },


          // {
          //   header: "Can I sell my tablet if it has a cracked screen?",
          //   body: "We accept tablets with cracked or damaged screens. The final quote will reflect the actual repair cost.",
          // },
          // {
          //   header: "Do you repair tablets before reselling them?",
          //   body: "All tablets go through professional repairs and quality checks before being resold or refurbished.",
          // },
          // {
          //   header: "What types of tablet issues can be repaired?",
          //   body: "We repair most issues, including broken screens, battery problems, charging port issues, software malfunctions, and speaker/MIC damage.",
          // },
          // {
          //   header:
          //     "Will you reduce the offer price if my tablet needs repair?",
          //   body: "Yes, the quote is adjusted based on the repair required. You’ll always get a transparent breakdown of deductions.",
          // },
          // {
          //   header: "Can I get my tablet repaired without selling it?",
          //   body: "Yes. You can opt for a repair-only service. Our team will assess the damage, provide a quote, and make the necessary repairs quickly.",
          // },
        ];
      default:
        return [
          {
            header: "General FAQ",
            body: "Find answers to common questions about our services.",
          },
        ];
    }
  })();

  return (
    <>
      <div className="accordian-container">
        {faqItems.map((item: FaqItem, index) => (
          <div
            key={index}
            className="accordian-blocks"
            onClick={() => handleOpen(index)}
          >
            <div className="accordian-number">➤</div>
            <div className="accordian-body">
              <SafeAccordion
                open={open === index}
                style={{ borderBottom: "1px solid #E0E0E0", border: "none" }}
                placeholder="true"
              >
                <SafeAccordionHeader
                  placeholder="Accordion Placeholder"
                  className="accordian-header"
                >
                  {item.header}
                </SafeAccordionHeader>

                <AccordionBody className="accordian-text">
                  {Array.isArray(item.body) ? (
                    <ul>
                      {item.body.map((step, stepIndex) => (
                        <li key={stepIndex}>{step}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>{item.body}</p>
                  )}
                </AccordionBody>
              </SafeAccordion>
            </div>
            <div className="accordian-button">
              <div className="accordian-button">


                <span>
                  {open === index ? (
                    <FontAwesomeIcon icon={faChevronUp} className="dropdown-icon" />
                  ) : (
                    <FontAwesomeIcon icon={faChevronDown} className="dropdown-icon" />
                  )}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};