"use client";
import React, { useCallback, useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { SearchProduct, SearchProductState } from "@/app/states/productState";
import { searchBrandCategoryProductAction } from "@/app/api/product/products";
import "./modelssearchbar.scss";

interface ProductSearchPageProps {
  brandSlug: string;
  categorySlug: string;
}

export const ModelsSearchBar = ({
  brandSlug,
  categorySlug,
}: ProductSearchPageProps) => {
  const router = useRouter();
  const [name, setName] = useState<string | "">("");

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [searchProduct, setSearchProduct] = useState<SearchProductState | null>(
    null
  );

  const fetchProduct = useCallback(async () => {
    if (!name.trim()) {
      setSearchProduct(null);
      return;
    }
    const params = {
      name: String(name.trim()),
      categorySlug: categorySlug,
      brandSlug: brandSlug,
      page: 1,
    };
    try {
      const productRes: SearchProductState =
        await searchBrandCategoryProductAction(params);
      setSearchProduct(productRes);
    } catch (error) {
      console.log(error);
    }
  }, [name, categorySlug, brandSlug]);

  useEffect(() => {
    const timeoutId: ReturnType<typeof setTimeout> = setTimeout(() => {
      fetchProduct();
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [name, fetchProduct]);

  const handleProduct = (
    category: string,
    brand: string,
    id: number,
    productSlug: string
  ) => {
    router.push(`/${category}/${brand}/${productSlug}`);
    setSearchProduct(null);
  };

  useEffect(() => {
    if (searchProduct) {
      console.log(searchProduct);
    }
  }, [searchProduct]);
  return (
    <div className="models-searchbar-container">
      <div className="inner-searchbar-container">
        <div className="choose-your-models">
          <h1 className="search-heading">
            Select Your Model
          </h1>
        </div>
        <div className="search-your-models">
          <div className="device-searchbar-container">
            <input
              type="search"
              onChange={(e) => setName(e.target.value)}
              placeholder="Search Your Device"
              className="device-searchbar"
            ></input>
            <div className="search-icon">
              <FontAwesomeIcon
                icon={faMagnifyingGlass}
                className="icon-design"
              />
            </div>
          </div>

          {searchProduct && searchProduct.results && (
            <div className="search-results-container shadow-sm">
              <ul>
                {searchProduct.results.map((result: SearchProduct, index) => (
                  <Link
                    key={result.id}
                    href={`/${result.category}/${result.slug}`}
                  >
                    <button
                      className={`btn ${
                        highlightedIndex === index ? "selected" : ""
                      }`}
                      onClick={() =>
                        handleProduct(
                          result.category,
                          result.brand,
                          result.id,
                          result.slug
                        )
                      }
                    >
                      <li key={result.id}>
                        <i className="fa fa-mobile"></i>
                        {result.name}
                      </li>
                    </button>
                  </Link>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
