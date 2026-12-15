"use client";
import React, { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import "./mobileheader.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faCircleChevronDown,
  // faHandshake,
  faLocationDot,
  faMobileScreenButton,
  faPhone,
  faScrewdriverWrench,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
// import { Login } from "../Login/Login";
import {
  Accordion,
  AccordionBody,
  AccordionHeader,
  // button,
} from "@material-tailwind/react";
import { Session } from "next-auth";
import LocationSelect from "../LocationSelect/LocationSelect";
// import { LoginModal } from "../Modal/LoginModal";

interface MobileHeaderProps {
  session: Session | null;
  status: "loading" | "authenticated" | "unauthenticated";
  isOpen: boolean;
  setCityModal: Dispatch<SetStateAction<boolean>>;
  cityModal: boolean;
  onOpen: () => void;
  onClose: () => void;
  setMenuOpened: Dispatch<SetStateAction<boolean>>;
  menuOpened: boolean;
}

export const MobileHeader = ({  isOpen, setCityModal, cityModal, setMenuOpened, menuOpened }: MobileHeaderProps) => {
  const [moreOpen, setMoreOpen] = useState(false);
  // const [menuOpened, setMenuOpened] = useState(false);
  const [open, setOpen] = useState(false);
  const [open2, setOpen2] = useState(false);
  const handleOpen = () => setOpen(!open);
  const handleOpen2 = () => setOpen2(!open2);

  const toggleMenuOpened = () => {
    setMenuOpened(!menuOpened);
  };

  const handleMoreOpen = () => setMoreOpen(!moreOpen);

  useEffect(() => {
    if (isOpen) {
      setMenuOpened(false)
      setCityModal(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen])


  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
  if (!menuOpened) return;

   const handleClickOutside = (e: MouseEvent) => {
    if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
      setMenuOpened(false);
    }
  };

  document.addEventListener("click", handleClickOutside);

  return () => {
    document.removeEventListener("click", handleClickOutside);
    console.log("Handle Click")
  };
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [menuOpened]);

  const handleCityOpenModal = () => {
    setCityModal(true);
    setMenuOpened(false);
  };

  return (
    <div 
    className="mobile-view-menu-container"
    >
      <div className="mobile-menu-icon" onClick={toggleMenuOpened}>
        {menuOpened ? <button><span>╳</span></button> : <FontAwesomeIcon icon={faBars} />}
      </div>

      {/* Phone view */}

      {menuOpened && (
        <>

          <div 
          ref={menuRef}
          className="mobile-nav-container"
          onClick={(e) => e.stopPropagation()}
          >
            <nav className="mobile-options">
              <ul>
                <li>
                  <a
                    onClick={handleCityOpenModal}
                    className="select-city-link"
                    style={{ cursor: "pointer" }}
                  >
                    <FontAwesomeIcon icon={faLocationDot} className="icon-design" />{" "}
                    Select City
                    {" "}
                  </a>

                  <LocationSelect
                    cityModal={cityModal}
                    setCityModal={setCityModal}
                    setMenuOpened={setMenuOpened}
                  />
                </li>

                {/* <li>
                  <Link href="/select-city" >
                    <FontAwesomeIcon
                      icon={faLocationDot}
                      className="icon-design"
                    />{" "}
                    Select City{" "}
                  </Link>
                </li> */}
                <div className="mob-login-container">

                  <div className="inner-mob-login-container">

                    <div className="login-text-container">
                      <span>Hello</span>
                      <p>Please Login/Signup</p>
                    </div>
                    <div className="mob-login-button-container">
                      {" "}
                      {/* <Login session={session} status={status}
                        isOpen={isOpen}
                        onOpen={onOpen}
                        onClose={onClose}
                      /> */}
                    </div>
                  </div>
                </div>

                <li >
                  <Link href={"tel:+919810314831"} >
                    <FontAwesomeIcon icon={faPhone} className="icon-design" />
                    Quick Call
                  </Link>
                </li>
                <li>
                  <Accordion
                    open={open}
                    className="sell-accordion"
                    placeholder="true"
                    onPointerEnterCapture={() => console.log("Pointer entered")}
                    onPointerLeaveCapture
                  >
                    <AccordionHeader
                      onClick={handleOpen}
                      className="accordian-header nav-option-contianer"
                      placeholder="Accordion Placeholder"
                      onPointerEnterCapture
                      onPointerLeaveCapture
                    >
                      <FontAwesomeIcon
                        icon={faMobileScreenButton}
                        className="icon-design"
                        style={{ marginTop: "-2px", fontWeight: "400" }}
                      />
                      Sell Product
                    </AccordionHeader>

                    <AccordionBody className="accordian-text">
                      <ul>
                        <li>
                          <Link onClick={() => setMenuOpened(false)} href="/sell-phones" style={{ paddingLeft: "24px" }}>Sell Phone</Link>
                        </li>
                        <li>
                          <Link onClick={() => setMenuOpened(false)} href="/sell-laptops" style={{ paddingLeft: "24px" }}>Sell Laptop</Link>
                        </li>
                        <li>
                          <Link onClick={() => setMenuOpened(false)} href="/sell-watches" style={{ paddingLeft: "24px" }}>Sell Watch</Link>
                        </li>
                        <li>
                          <Link onClick={() => setMenuOpened(false)} href="/sell-tablets" style={{ paddingLeft: "24px" }}>Sell Tablets</Link>
                        </li>
                      </ul>
                    </AccordionBody>
                  </Accordion>
                </li>

                <li>
                  <Accordion
                    open={open2}
                    className="sell-accordion"
                    placeholder="true"
                    onPointerEnterCapture={() => console.log("Pointer entered")}
                    onPointerLeaveCapture
                  >
                    <AccordionHeader
                      onClick={handleOpen2}
                      className="accordian-header nav-option-contianer"
                      placeholder="Accordion Placeholder"
                      onPointerEnterCapture
                      onPointerLeaveCapture
                    >
                      <FontAwesomeIcon
                        icon={faScrewdriverWrench}
                        className="icon-design"
                        style={{ marginTop: "-2px", fontWeight: "400" }}
                      />
                      Repair Device
                    </AccordionHeader>

                    <AccordionBody className="accordian-text">
                      <ul>
                        <li>
                          <Link onClick={() => setMenuOpened(false)} href="/repair-phones" style={{ paddingLeft: "24px" }}>Repair Phone</Link>
                        </li>
                        <li>
                          <Link onClick={() => setMenuOpened(false)} href="/repair-tablets" style={{ paddingLeft: "24px" }}>Repair Tablets</Link>
                        </li>
                      </ul>
                    </AccordionBody>
                  </Accordion>
                </li>

                <li>
                  <Accordion
                    open={moreOpen}
                    className="sell-accordion"
                    // style={{ borderBottom: "1px solid #E0E0E0" }}
                    placeholder="true"
                    onPointerEnterCapture={() => console.log("Pointer entered")}
                    onPointerLeaveCapture
                  >
                    <AccordionHeader
                      onClick={handleMoreOpen}
                      className="accordian-header nav-option-contianer"
                      placeholder="Accordion Placeholder"
                      onPointerEnterCapture
                      onPointerLeaveCapture
                    >
                      <FontAwesomeIcon
                        icon={faCircleChevronDown}
                        className="icon-design"
                        style={{ marginTop: "-2px" }}
                      />
                      More
                      {/* <FontAwesomeIcon icon={faAngleDown} className="icon-design" /> */}
                    </AccordionHeader>

                    <AccordionBody className="accordian-text">
                      <ul>
                        <li>
                          <Link onClick={() => setMenuOpened(false)} href="/about" style={{ paddingLeft: "24px" }}>About</Link>
                        </li>
                        <li>
                          <Link onClick={() => setMenuOpened(false)} href="/contact-us" style={{ paddingLeft: "24px" }}>Contact Us</Link>
                        </li>
                        <li>
                          <Link onClick={() => setMenuOpened(false)} href="/blogs" style={{ paddingLeft: "24px" }}>Blogs</Link>
                        </li>
                        {/* <li>
                          <Link href="/sell-tablets" style={{paddingLeft:"24px"}}>Our Story</Link>
                        </li> */}
                      </ul>
                    </AccordionBody>
                  </Accordion>
                </li>
              </ul>
            </nav>
          </div>
        </>
      )}
    </div>
  );
};
