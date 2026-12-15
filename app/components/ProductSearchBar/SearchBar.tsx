'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react';
import "./searchbar.scss"

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { searchProductAction } from '@/app/api/product/products';
import { SearchProduct, SearchProductState } from '@/app/states/productState';
import { useRouter } from 'next/navigation'
import Link from 'next/link';

export const SearchBar = () => {
  const router = useRouter();
  const [name, setName] = useState<string>('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [searchProduct, setSearchProduct] = useState<SearchProductState | null>(null);
  const resultsContainerRef = useRef<HTMLDivElement>(null);

  const fetchProduct = useCallback(async () => {
    if (!name.trim()) {
      setSearchProduct(null); // Clear search results if input is empty
      return;
    }
    const params = {
      name: String(name.trim()),
      page: 1,
    };
    try {
      const productRes: SearchProductState = await searchProductAction(params)
      setSearchProduct(productRes);

    } catch (error) {
      console.log(error);

    }
  }, [name])

  useEffect(() => {
    const timeoutId: ReturnType<typeof setTimeout> = setTimeout(() => {
      fetchProduct();
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [name, fetchProduct]);

  const handleProduct = (category: string, brand: string, id: number, productSlug: string) => {
    router.push(`/${category}/${brand}/${productSlug}`)
    setSearchProduct(null)
  }

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        resultsContainerRef.current &&
        !resultsContainerRef.current.contains(event.target as Node)
      ) {
        setSearchProduct(null)
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
    if (searchProduct?.results) {
      if (e.key === 'Enter' && searchProduct.results[highlightedIndex]) {
        e.preventDefault(); // Prevent the default form submission
        const { category, brand, id, slug } = searchProduct.results[highlightedIndex];
        handleProduct(category, brand, id, slug);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setHighlightedIndex((prevIndex) =>
          prevIndex < searchProduct.results!.length - 1 ? prevIndex + 1 : prevIndex
        );
      } else if (e.key === 'ArrowUp') {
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

  return (
    <div className='searchbar-container' ref={resultsContainerRef}>
      <form className="search-container" onKeyDown={handleKeyDown}>

        <input onChange={(e) => setName(e.target.value)} type="search" placeholder='Search Your Product' className='searchbar'></input>
        <div className='search-icon'>
          <FontAwesomeIcon icon={faMagnifyingGlass} className='icon-design' />
        </div>
      </form>
      {searchProduct && searchProduct.results && (
        <div className="search-results-container shadow-sm">
          <ul>
            {searchProduct.results.map((result: SearchProduct, index) => (   
              <Link
                key={result.id}
                href={`/${result.category}/${result.brand}/${result.slug}`}
              >
                <button
                  className={`btn ${highlightedIndex === index ? 'selected' : ''}`}
                  onClick={() => handleProduct(result.category, result.brand, result.id, result.slug)}>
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
  )
}
