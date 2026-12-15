import React from 'react'
import './nodefects.scss'
import Image from 'next/image';
import { decryptData } from '@/app/utils/encryption';
import { Order } from '@/app/states/orderState';

export const NoDefects = () => {
  const storedOrder = localStorage.getItem("ord");
  const order: Order | null = storedOrder ? decryptData<Order>(storedOrder) : null;
  const categoryImageMap: Record<string, string> = {
    "sell-phones": "https://sellnservice-s3-prod.s3.ap-south-1.amazonaws.com/media/extras/phone-no-defects.webp",
    "sell-tablets": "https://sellnservice-s3-prod.s3.ap-south-1.amazonaws.com/media/extras/tablet-no-defects.webp",
    "sell-watches": "https://sellnservice-s3-prod.s3.ap-south-1.amazonaws.com/media/extras/watch-no-defects.webp", // same as tablets
    "sell-laptops": "https://sellnservice-s3-prod.s3.ap-south-1.amazonaws.com/media/extras/no-laptop-defects+.webp"
  };

  const category = order?.prod_category_slug;
  const noDefectImage = categoryImageMap[category ?? ""] || "";

  return (
    <>
      <div className="no-defects-container">

        <Image
          src={noDefectImage}
          alt="Phone images"
          fill
          priority
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
        />
      </div>
    </>
  )
}
