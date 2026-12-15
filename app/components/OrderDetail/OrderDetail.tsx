import './orderdetail.scss'
import Image from 'next/image';
import Link from 'next/link';
// import { Order } from '@/app/states/orderState';
import { VariantResponse } from '@/app/states/productState';

interface OrderDetailProps {

    enhancedPrice: number | null;
    product_variant: VariantResponse;
}

export const OrderDetail = ({ product_variant, enhancedPrice }: OrderDetailProps) => {


    return (
        <div className='order-detail-container'>
            <div className='inner-order-detail-container'>
                {product_variant && (
                    <>
                        <div className="product-images-section">
                            <div className='image-container'>
                                <Image
                                    src={product_variant?.product?.image || "/placeholder.png"}
                                    alt="Phone images"
                                    fill
                                    priority
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                                />
                            </div>
                        </div>
                        <div className='details-container'>
                            <div className='inner-details-continer'>
                                <div className='name-container'>
                                    <span>{product_variant?.product?.name}</span>
                                </div>
                                <div className='selected-varient-container'>
                                    <p>Selected Variant</p>
                                    <div className='selected-varient'>
                                        <p>{product_variant?.variant?.name}</p>
                                    </div>
                                </div>
                                <div className='price-container'>
                                    <span> ₹{Math.ceil(enhancedPrice ?? 0)}</span>
                                </div>
                                <div className='exact-value-container'>
                                    <p>This is an estimated value of your device</p>
                                    <Link href={{
                                        pathname: "/sell/product-inspection",
                                        query: {
                                            key: product_variant?.variant.slug,
                                        },
                                    }} className='exact-value-button'>
                                        <button>Get Final Quote</button>
                                    </Link>
                                </div>
                            </div>

                        </div>
                    </>
                )}
            </div>
        </div>
    )
}