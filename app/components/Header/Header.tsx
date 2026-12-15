"use client";
import "./header.scss";
import Link from "next/link";
import Image from "next/image";
// import { Login } from "../Login/Login";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import LocationSelect from "../LocationSelect/LocationSelect";
// import dynamic from "next/dynamic";
// import { LocationModal } from '../LocationModal/LocationModal';
// import { LocationSelect } from "../LocationSelect/LocationSelect";
import { MobileHeader } from "../MobileHeader/MobileHeader";

import { useSession } from "next-auth/react";
import { useState } from "react";

// const LocationSelect = dynamic(
//   () => import("../LocationSelect/LocationSelect").then((mod) => mod.default),
//   {
//     ssr: false, // Disable SSR for client-side components
//     loading: () => <span>Loading...</span>, // Optional: a placeholder while loading
//   }
// );

export const Header = () => {
  const { data: session, status } = useSession();
  const [loginOpen, setLoginOpen] = useState(false);
  const [cityModal, setCityModal] = useState<boolean>(false);
  const [menuOpened, setMenuOpened] = useState(false);

  // const handleCloseCityModal = () => setCityModal(false);

  // const handleCityOpenModal = () => setCityModal(true);

  // const handleCityOpenModal = () => {
  //   setCityModal(true);
  // };

  // const [menuOpened, setMenuOpened] = useState(false);
  // const headerRef = useRef<HTMLDivElement | null>(null);
  // const [open, setOpen] = useState(false);
  // const [moreOpen, setMoreOpen] = useState(false)
  // const [cityModal, setCityModal] = useState<boolean>(false)

  // const handleOpen = () => setOpen(!open);
  // const handleMoreOpen = () => setMoreOpen(!moreOpen)
  // const handleCityOpenModal = () => setCityModal(true);
  // const handleCloseCityModal = () => setCityModal(false);

  // const toggleMenuOpened = () => {
  //   setMenuOpened(!menuOpened);
  // };

  return (
    <>
      {/* <div className="header-container" ref={headerRef}> */}
      <div className="full-header-container">
        <div className="header-container">
          {/* <LocationModal isOpen={cityModal} closeModal={handleCloseCityModal} /> */}
          <div className="logo-container">
            <div className="logo-icon">
              <Link href={`/`}>
                <Image
                  src="/images/sns-logo.webp"
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                  className="service-image"
                />
              </Link>
            </div>
          </div>
          <div className="navigation-container">
            <nav className="options">
              <ul>
                <li>
               
                </li>
                <li>
                  <div
                    className="city-login-container"
                    style={{ cursor: "pointer" }}
                  >
                    <FontAwesomeIcon icon={faLocationDot} className="icon-design" />

                    <LocationSelect cityModal={cityModal} setCityModal={setCityModal} setMenuOpened={setMenuOpened} />
                  </div>
                </li>
                <li>
                  <Link href={"tel:+919810314831"}>Quick Call</Link>
                </li>
                <li>
                  <Link href="/" className="nav-option-contianer">
                    Sell Product{" "}
                    <FontAwesomeIcon icon={faAngleDown} className="icon-design" />
                  </Link>
                  <ul className="submenu">
                    <li>
                      <Link href="/sell-phones">Sell Phone</Link>
                    </li>
                    <li>
                      <Link href="/sell-laptops">Sell Laptop</Link>
                    </li>
                    <li>
                      <Link href="/sell-watches">Sell Watch</Link>
                    </li>
                    <li>
                      <Link href="/sell-tablets">Sell Tablets</Link>
                    </li>
                  </ul>
                </li>

                <li>
                  <Link href="/" className="nav-option-contianer">
                    Repair Product{" "}
                    <FontAwesomeIcon icon={faAngleDown} className="icon-design" />
                  </Link>
                  <ul className="submenu">
                    <li>
                      <Link href="/repair-phones">Repair Phone</Link>
                    </li>

                    <li>
                      <Link href="/repair-tablets">Repair Tablets</Link>
                    </li>
                  </ul>
                </li>

                <li>
                  <Link href="/">Be Partner</Link>
                </li>
                <li>
                  <Link href="/" style={{ marginRight: "-22px" }}>
                    More
                    <FontAwesomeIcon icon={faAngleDown} className="icon-design" />
                  </Link>
                  <ul className="submenu">
                    <li>
                      <Link href="/about">About</Link>
                    </li>
                    <li>
                      <Link href="/contact-us">Contact Us</Link>
                    </li>
                    <li>
                      <Link href="/blogs">Blogs</Link>
                    </li>
                    {/* <li>
                    <Link href="/our-story">Our Story</Link>
                  </li> */}
                  </ul>
                </li>
              </ul>
            </nav>
          </div>
          <MobileHeader session={session} status={status}
            isOpen={loginOpen}
            setCityModal={setCityModal}
            cityModal={cityModal}
            onOpen={() => setLoginOpen(true)}
            onClose={() => setLoginOpen(false)}
            setMenuOpened={setMenuOpened}
            menuOpened={menuOpened}
          />
          <div className="login-container">
            {/* <Login session={session} status={status}
              isOpen={loginOpen}
              onOpen={() => setLoginOpen(true)}
              onClose={() => setLoginOpen(false)}
            /> */}
          </div>
        </div>
      </div>
    </>
  );
};
