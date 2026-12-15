"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import "./brandsearchbar.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  // faArrowCircleRight,
  // faCheck,
  faMagnifyingGlass,
} from "@fortawesome/free-solid-svg-icons";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { SearchProduct, SearchProductState } from "@/app/states/productState";
import { searchCategoryProductAction } from "@/app/api/product/products";

interface BrandSearchProps {
  categorySlug: string;
}
export const BrandSearchBar = ({ categorySlug }: BrandSearchProps) => {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [name, setName] = useState<string>("");
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [searchProduct, setSearchProduct] = useState<SearchProductState | null>(
    null
  );
  const resultsContainerRef = useRef<HTMLDivElement>(null);

  const fetchProduct = useCallback(async () => {
    if (!name.trim()) {
      setSearchProduct(null);
      return;
    }
    const params = {
      name: String(name.trim()),
      categorySlug: categorySlug,
      page: 1,
    };
    try {
      const productRes: SearchProductState = await searchCategoryProductAction(
        params
      );
      setSearchProduct(productRes);
    } catch (error) {
      console.log(error);
    }
  }, [name, categorySlug]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        resultsContainerRef.current &&
        !resultsContainerRef.current.contains(event.target as Node)
      ) {
        setSearchProduct(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
    if (searchProduct?.results) {
      if (e.key === "Enter" && searchProduct.results[highlightedIndex]) {
        e.preventDefault(); // Prevent the default form submission
        const { category, brand, id, slug } =
          searchProduct.results[highlightedIndex];
        handleProduct(category, brand, id, slug);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setHighlightedIndex((prevIndex) =>
          prevIndex < searchProduct.results!.length - 1
            ? prevIndex + 1
            : prevIndex
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setHighlightedIndex((prevIndex) =>
          prevIndex > 0 ? prevIndex - 1 : prevIndex
        );
      }
    }
  };

  useEffect(() => {
    if (searchProduct?.results && searchProduct.results.length > 0) {
      setHighlightedIndex(0);
    } else {
      setHighlightedIndex(-1);
    }
  }, [searchProduct]);

  useEffect(() => {
    const titles: Record<string, string> = {
      "sell-phones": "Phone",
      "sell-tablets": "Tablet",
      "sell-laptops": "Laptop",
      "sell-watches": "Watches",
      "repair-phones": "Phone",
      "repair-tablets": "Tablets",
    };

    setTitle(titles[categorySlug]);
  }, [categorySlug]);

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

  return (
    <div className="search-brand-container" ref={resultsContainerRef}>
      <div className="inner-search-brand-container">
        <div className="video-and-searchbar-contaienr">
          <div className="news-container">
            <div className="inner-news-container">
              <video controls autoPlay muted loop>
                <source
                  src="https://sellnservice-s3-prod.s3.ap-south-1.amazonaws.com/media/extras/sns-video.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
          <div className="brand-searchbar-container">
            <h2 className="heading">
              Search Your
              <span> {title}</span>
            </h2>
            <div className="search-bar-input">
              <form className="search-container" onKeyDown={handleKeyDown}>
                <input
                  type="search"
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Search Your Device"
                  className="searchbar"
                />
                <div className="search-icon">
                  <FontAwesomeIcon
                    icon={faMagnifyingGlass}
                    className="icon-design"
                  />
                </div>
              </form>
              {searchProduct && searchProduct.results && (
                <div className="search-results-container shadow-sm">
                  <ul>
                    {searchProduct.results.map(
                      (result: SearchProduct, index) => (
                        <Link
                          key={result.id}
                          href={`/${result.category}/${result.brand}/${result.slug}`}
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
                      )
                    )}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
