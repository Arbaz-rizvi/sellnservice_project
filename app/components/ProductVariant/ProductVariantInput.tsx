'use client'
import React, { useState } from 'react'
import "./variantinput.scss"
import { Variant } from '@/app/states/productState'
import Navigate from '../Navigation/Navigation';

interface ProductInputProps {
    variants: Variant[];
    categorySlug: string;
    //  onVariantPress: (variantId: number) => void;
}

export const ProductVariantInput = ({ variants, categorySlug }: ProductInputProps) => {
    const [selectedVariantId, setSelectedVariantId] = useState<number | null>(null);
    const [variantSlug, setVariantSlug] = useState<string>("");



    return (
          <div className='radio-button-container'>
            <div className='radio-container'>
                {variants.map((variant: Variant) => (
                    <div className='radio-button' key={variant.id}>
                        <input
                            type='radio'
                            id={`variant-${variant.id}`}
                            name={`variant-${variant.id}`}
                            // name='radioButton'
                            value={variant.id}
                            className='large-radio-button'
                            checked={selectedVariantId === variant.id}
                            onChange={(e) => {
                                setSelectedVariantId(Number(e.target.value));
                                setVariantSlug(variant.slug);
                                }}
                        // onClick={handleVariantClick}
                        />
                        <label htmlFor={`variant-${variant.id}`} style={{color:"#394b38", fontWeight:"550"}}>{variant.variant}</label>
                    </div>
                ))}
            </div>
            <div className='continue-button'>
                {variantSlug
                    && <Navigate to={`/${categorySlug}/${variantSlug}`} />}

            </div>
        </div>
    )
}

