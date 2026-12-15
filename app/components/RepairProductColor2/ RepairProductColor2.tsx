import React from 'react'
import './repairproductcolor2.scss';
import Image from 'next/image';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInfo,faMobileAlt} from '@fortawesome/free-solid-svg-icons';
// import "@fortawesome/fontawesome-free/css/all.min.css";
// import {
//   // faArrowCircleRight,
//   // faCheck,

// } from "@fortawesome/free-solid-svg-icons";
export const RepairProductColor2 = () => {
  return (
    <div className='full-page-container'>
      <div className="repair-products-congtainer">
        <div className="inner-repair-products-congtainer">
          <div className="products-color-body-container">
            <h4>Identify Your Colour</h4>
            <p>Knowing the exact color helps us ensure we have the correct replacement housing or
              chassis parts ready for your device.</p>
            <div className="colors-cards-container">
              <div className="colors-cards">
                <div className="color"></div>
                <span>Black</span>
              </div>
              <div className="colors-cards">
                <div className="color" style={{ backgroundColor: '#D1DCE3' }}></div>
                <span>Blue</span>
              </div>
              <div className="colors-cards">
                <div className="color" style={{ backgroundColor: '#D2E3D6' }}></div>
                <span>Green</span>
              </div>
              <div className="colors-cards">
                <div className="color" style={{ backgroundColor: '#F5E8C1' }}></div>
                <span>Yellow</span>
              </div>
              <div className="colors-cards">
                <div className="color" style={{ backgroundColor: '#E9D4D5' }}></div>
                <span>Pink</span>
              </div>
            </div>
            <div className="repair-product-color-disclaimer">
              <div className="disclaimer-icon">
                <FontAwesomeIcon icon={faInfo} />
              </div>
              <div className="disclaimer-content">
                <h4>Disclaimer: Unsure about your color?</h4>
                <p>
                  You can find the model and color information in your device&apos;s{" "}
                  <strong>Settings &gt; General &gt; About</strong> section.
                </p>

                <p>
                  If you are still unsure, our technicians will confirm upon arrival.
                </p>
              </div>
              <div className="disclaimer-phone">
                <FontAwesomeIcon icon={faMobileAlt} className="disclaimer-phone" />
                <span>?</span>
              </div>
            </div>
            <div className="repair-product-color-button-disclaimer">
              <button className="change-device-button">Change Device</button>
              <button>Continue to Steps</button>
            </div>
          </div>
          <div className="products-color-nav-container">
            <div className="selected-device">
              <span>Selected Device</span>
            </div>
            <div className="repair-device-image-container">
              <div className="repair-image-circle"></div>
              <Image
                src="/images/iphone-16-pro-max.webp"
                alt="iPhone 16 Pro Max"
                width={220}
                height={220}
                priority
                className="repair-device-image"
              />
            </div>
            <h3>iPhone 16 Pro Max</h3>
            <div className="device-features">
            </div>
            <div className="device-info">
              <div className="info-row">
                <span>Brand</span>
                <strong>Apple</strong>
              </div>
              <div className="info-row">
                <span>Model</span>
                <strong>iPhone 16 Pro Max</strong>
              </div>
              <div className="info-row">
                <span>Category</span>
                <strong>Smartphone</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

