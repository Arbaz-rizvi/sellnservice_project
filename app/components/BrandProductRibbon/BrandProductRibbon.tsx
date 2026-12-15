"use client"
import React, { useEffect, useState } from 'react';
import "./brandproductribbon.scss";
import Link from 'next/link';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowCircleRight } from "@fortawesome/free-solid-svg-icons";
import { ProductPageData, RepairProductPageData } from '@/app/states/productState';


interface BrandProductRibbonProps {
  data: ProductPageData | RepairProductPageData | undefined,
  categorySlug: string;

}


export const BrandProductRibbon = ({ data, categorySlug }: BrandProductRibbonProps) => {
  const [title, setTitle] = useState<string>("")
  const [header, setHeader] = useState<string>("")

  useEffect(() => {
    const titles: Record<string, string> = {
      "sell-phones": "Mobile Phone",
      "sell-tablets": "Tablet",
      "sell-laptops": "Laptop",
      "sell-watches": "Watches",
      "repair-phones": "Mobile Phone",
      "repair-tablets": "Tablets",
    }

    const headers: Record<string, string> = {
      "sell-phones": "Sell Old",
      "sell-tablets": "Sell Old",
      "sell-laptops": "Sell Old",
      "sell-watches": "Sell Old",
      "repair-phones": "Repair",
      "repair-tablets": "Repair",
    }

    setTitle(titles[categorySlug] || "")
    setHeader(headers[categorySlug] || "")
  }, [categorySlug])

  // ✅ Normalize BRAND
  const normalizedBrand = (() => {
    if (!data) return null

    if (data.type === "brand") {
      return {
        title: data.brand?.title,
        slug: data.brand?.slug
      }
    }

    if (data.type === "repair_brand") {
      return {
        title: data.brand_title,
        slug: data.brand_slug
      }
    }

    return null
  })()

  // ✅ Normalize PRODUCT (added variant case)
  const normalizedProduct = (() => {
    if (!data) return null

    if (
      data.type === "product" ||
      data.type === "repair_product" ||
      data.type === "variant"
    ) {
      return {
        name: data.product?.name,
        slug: data.product?.slug
      }
    }

    return null
  })()

  // ✅ Normalize VARIANT
  const normalizedVariant = (() => {
    if (data?.type === "variant") {
      return {
        name: data.variant?.name,
        slug: data.variant?.slug || data.variant?.id
      }
    }
    return null
  })()

  // ✅ Build steps
  const buildSteps = () => {
    const steps = [
      { label: "Home", href: "/" },
      { label: `${header} ${title}`, href: `/${categorySlug}` }
    ]

    if (!data) return steps

    // BRAND
    if (data.type === "brand" || data.type === "repair_brand") {
      if (normalizedBrand?.title && normalizedBrand?.slug) {
        steps.push({
          label: normalizedBrand.title,
          href: `/${categorySlug}/${normalizedBrand.slug}`
        })
      }
    }

    // PRODUCT
    if (data.type === "product" || data.type === "repair_product") {
      // 👉 Add BRAND step FIRST
      if (data.product?.brand_slug) {
        steps.push({
          label: data.product.brand_title,
          href: `/${categorySlug}/${data.product.brand_slug}`
        })
      }

      // 👉 Then PRODUCT
      if (normalizedProduct?.name && normalizedProduct?.slug) {
        steps.push({
          label: normalizedProduct.name,
          href: `/${categorySlug}/${normalizedProduct.slug}`
        })
      }
    }

    // VARIANT
    if (data.type === "variant") {
      // 👉 BRAND
      if (data.product?.brand_slug) {
        steps.push({
          label: data.product.brand_title,
          href: `/${categorySlug}/${data.product.brand_slug}`
        })
      }

      // 👉 PRODUCT
      if (normalizedProduct?.name && normalizedProduct?.slug) {
        steps.push({
          label: normalizedProduct.name,
          href: `/${categorySlug}/${normalizedProduct.slug}`
        })
      }

      // 👉 VARIANT
      if (normalizedVariant?.name && normalizedVariant?.slug) {
        steps.push({
          label: normalizedVariant.name,
          href: `/${categorySlug}/${normalizedVariant.slug}`
        })
      }
    }

    return steps
  }

  // ✅ Title logic
  const getTitle = () => {
    if (!data) return `${header} ${title}`

    if (data.type === "brand" || data.type === "repair_brand") {
      return `${header} ${normalizedBrand?.title || ""} ${title}`
    }

    if (data.type === "product" || data.type === "repair_product") {
      return `${header} ${normalizedProduct?.name || ""}`
    }

    if (data.type === "variant") {
      return `${header} ${normalizedProduct?.name || ""} (${normalizedVariant?.name || ""})`
    }

    return `${header} ${title}`
  }

  const steps = buildSteps()

  return (
    <>
        <div className="brand-strip-container">
          <div className="inner-strip-container">
            <div className="ribbon-title-container">
              <h1>{getTitle()}</h1>
            </div>

            <div className="page-steps">
              {steps.map((step, index) => (

                <div key={index} className="step-item">

                  <Link
                    href={step.href}
                    className="steps"
                  >
                    {step.label}
                  </Link>

                  {index !== steps.length - 1 && (
                    <span className="separator">
                      <FontAwesomeIcon icon={faArrowCircleRight} />
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
    </>
  )
}