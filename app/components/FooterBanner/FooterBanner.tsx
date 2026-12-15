import React from 'react'
import "./footerbanner.scss"
import Image from 'next/image';


export const FooterBanner = () => {
    return (
        <div className='servicebanner-container'>
            <div className="servicebanner">
                <Image
                    src="https://sellnservice-s3-prod.s3.ap-south-1.amazonaws.com/media/extras/sns-footer-bnr.webp"
                    alt="servicebanner"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
 
                />
            </div>
        </div>
    )
}
