import React from 'react'
import './repairproductcolor2.scss';
import Image from 'next/image';
import { ProductColor, RepairProduct } from '@/app/states/productState';
import Link from 'next/link';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faInfo, faMobileAlt } from '@fortawesome/free-solid-svg-icons';

interface RepairProductProps {
  repair_product_color: RepairProduct;
}

export const RepairProductColor2 = ({ repair_product_color }: RepairProductProps) => {

  console.log("repair_product_color", repair_product_color);
  return (
    <div className='full-page-container'>

      <div className="repair-products-congtainer">
        <div className="inner-repair-products-congtainer">
          <div className="products-color-body-container">
            <h4>Select Your Device Colour</h4>
            <p>Knowing the exact color helps us ensure we have the correct replacement housing or
              chassis parts ready for your device.
            </p>

            {repair_product_color?.product_color && (
              <div
                className="colors-cards-container"
              >
                {repair_product_color.product_color.map((color: ProductColor) => (
                  <Link 
                   href={`/repair/repair-product-inspection?key1=${repair_product_color.slug}&key2=${color.slug}`}
                  className="colors-cards" key={color.id}>
                    <div className='color' style={{backgroundColor:color.product_color_value}}></div>
                    <span>{color.title}</span>
                  </Link>
                ))}
              </div>
            )}
            <div className="repair-product-color-disclaimer">
              <div className="disclaimer-icon">
                 <FontAwesomeIcon icon={faInfo}  />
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
             <Link href={`/${repair_product_color.cat_slug}/${repair_product_color.brand_slug}`}><button className="change-device-button">Change Device</button></Link>
              {/* <button>Continue to Steps</button> */}
            </div>

          </div>
          <div className="products-color-nav-container">

            <div className="selected-device">
              <span>Selected Device</span>
            </div>

            <div className="repair-device-image-container">
              <div className="image-circle"></div>
              <Image
                src={repair_product_color?.image || '/images/iphone-16-pro-max.png'}
                alt="iPhone 16 Pro Max"
                width={250}
                height={250}
                priority
                className="repair-device-image"
              />
            </div>
            <h3>{repair_product_color?.name}</h3>
            <div className="device-features">
            </div>
            <div className="device-info">
              <div className="info-row">
                <span>Brand</span>
                <strong>{repair_product_color?.brand_title}</strong>
              </div>

              <div className="info-row">
                <span>Model</span>
                <strong>{repair_product_color?.name}</strong>
              </div>

              <div className="info-row">
                <span>Category</span>
                <strong>{repair_product_color?.cat_title}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}