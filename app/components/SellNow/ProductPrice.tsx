"use client"
import React, { useEffect, useState } from 'react'
import './productprice.scss'
import { useRouter } from 'next/navigation'
import Image from 'next/image';
import { Order, PickupOrder } from '@/app/states/orderState';
import { decryptData } from '@/app/utils/encryption';
import { useSession } from 'next-auth/react';

export const ProductPrice = () => {
  const [incompelteOrder, setIncompleteOrder] = useState<PickupOrder | null>();
  const [order, setOrder] = useState<Order | null>();
  const [isChecked, setIsChecked] = useState(false);
  const router = useRouter()
  const { data: session } = useSession();
  const loadOrderFromLocalStorage = () => {
    const storedOrder = localStorage.getItem("incompleteOrder");
    const storedInitOrder = localStorage.getItem("ord");
    if (storedOrder && storedInitOrder) {
      try {
       
        // setIncompleteOrder(JSON.parse(atob(storedOrder)));
        // setOrder(JSON.parse(atob(storedInitOrder)));
        setIncompleteOrder(decryptData<PickupOrder>(storedOrder));
        setOrder(decryptData<Order>(storedInitOrder));
      } catch (error) {
        console.error("Failed to parse order data:", error);
      }
    }
  };
  useEffect(() => {
    loadOrderFromLocalStorage();  // Load initially

    const handleStorageChange = () => {
      loadOrderFromLocalStorage();
    };
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const handleSellNow = () => {
    if (!isChecked) return;
  // 🚫 block staff users
  if (session?.user.is_staff) return;

  router.push("/confirm-orders");
  };
  
  return (
    <div className='product-price-container'>
      <div className='inner-product-price-container'>
        {incompelteOrder && order && (
          <>
            <div className="product-price-body-containe">
              <div className="product-image-container">
                <Image
                  src={order.prod_image}
                  alt="Phone images"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                />
              </div>
              <div className="product-detail-container">
                <div className="inner-product-detail-container">
                  <div className="product-name-container">
                    <span>{order?.product}</span>&nbsp;
                    <span>({order?.variant})</span>
                  </div>
                  <div className="varient-container">

                  </div>
                  <div className="selling-price-container">
                    <span>Selling Price</span>
                  </div>
                  <div className="price-container">
                    {incompelteOrder.final_price > 0 && (
                      <span>₹ {incompelteOrder?.final_price}</span>
                    )}

                  </div>
                  <div className="Disclaimer-container">
                    {incompelteOrder?.final_price > 0 ? (
                      <span><b>Disclaimer:</b> Please note this amount is subject to change upon pysical device inspection</span>
                    ) : (
                      <span><b>Disclaimer:</b> Your device has contain many issues please contact to our customer suppert</span>
                    )}

                  </div>
                </div>
              </div>
            </div>
            <div className='product-price-nav-containe'>
              <div className="offered-price-container">
                {incompelteOrder && (
                  <>
                    {incompelteOrder.final_price > 0 ? (
                      <>
                        <h2>Offered Price</h2>
                        <span className='flex items-center gap-2'>Evaluated Price: <p>{incompelteOrder?.final_price}</p></span>
                        <span className='flex items-center gap-2'>Pickup Charges: <p>0.00</p></span>
                        <span className='flex items-center gap-2'>Total: <p style={{ fontSize: "22px" }}>{incompelteOrder?.final_price}</p></span>
                        <div style={{ marginTop: "20px" }}>
                          <span className='flex items-center gap-2'>
                            <input type='checkbox' onChange={(e) => setIsChecked(e.target.checked)} ></input>
                            I agree to the Terms & Conditions
                          </span>
                          <span>

                            <button
                              className={`sell-now-button ${isChecked ? "enabled" : "disabled"}`}
                              onClick={handleSellNow}
                              disabled={!isChecked}
                            >Sell Now</button>
                          </span>
                        </div>
                      </>
                    ) : (
                      <div>
                        <p style={{ color: "white" }}>Your device has contain many issues please contact to our customer suppert</p>
                      </div>
                    )}

                  </>
                )}

              </div>
            </div>
          </>
        )}

      </div>
    </div>
  )
}
