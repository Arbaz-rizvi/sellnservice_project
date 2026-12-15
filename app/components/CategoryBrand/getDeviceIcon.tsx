import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLaptop,
  faMobileAlt,
  faTablet,
  // faTabletScreenButton,
} from "@fortawesome/free-solid-svg-icons";
import { Watch } from "lucide-react";

export const getDeviceIcon = (type: string) => {
  switch (type.toLowerCase()) {
    case "sell-phones":
    case "mobile":
      return <FontAwesomeIcon icon={faMobileAlt} className="gadgets-icn" />;

    case "sell-tablets":
    case "tab":
      return (
        <FontAwesomeIcon
          icon={faTablet}
          className="gadgets-icn"
        />
      );

    case "sell-watches":
    case "watch":
      return <Watch className="gadgets-icn" />;

    case "sell-laptops":
    case "macbook":
    case "laptop":
      return <FontAwesomeIcon icon={faLaptop} className="gadgets-icn" />;

    default:
      return <FontAwesomeIcon icon={faMobileAlt} className="gadgets-icn" />;
  }
};