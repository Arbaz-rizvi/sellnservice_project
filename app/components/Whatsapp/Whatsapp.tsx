import React from "react";
import "./whatsapp.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faPhone } from "@fortawesome/free-solid-svg-icons";

export const Whatsapp = () => {
  const phoneNumber = "+919810314831"; // Replace with your number
  const whatsappMessage = "Hi, I support with your service";
  return (
    <>
      <div className="whatsapp">
        <a
          href={`https://wa.me/${phoneNumber.replace(/\D/g, "")}?text=${encodeURIComponent(whatsappMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FontAwesomeIcon icon={faWhatsapp} fontSize="25px" color="white" />
          <span>Contact Us</span>
        </a>
      </div>

      <div className="phone">
        <a href={`tel:${phoneNumber}`}>
          <FontAwesomeIcon icon={faPhone} fontSize="25px" color="white" />
          
        </a>
      </div>
    </>
  );
};
