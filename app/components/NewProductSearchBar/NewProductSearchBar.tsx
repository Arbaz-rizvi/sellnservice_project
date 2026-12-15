'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react';
import "./newproductsearchbar.scss"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass, faSpinner, faPhone } from "@fortawesome/free-solid-svg-icons";
import { searchProductAction } from '@/app/api/product/products';
import { SearchProduct, SearchProductState } from '@/app/states/productState';
import { useRouter } from 'next/navigation'
import { Portal } from '../Portal/Portal';
import Image from 'next/image';

const MAX_RESULTS = 8;
const DEBOUNCE_MS = 300;
const MIN_SEARCH_LENGTH = 2;

export const NewProductSearchBar = () => {
  const router = useRouter();
  const [name, setName] = useState<string>('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [searchProduct, setSearchProduct] = useState<SearchProductState | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const resultsContainerRef = useRef<HTMLDivElement>(null);
  const [showCallbackForm, setShowCallbackForm] = useState(false);
  const [mobileNumber, setMobileNumber] = useState('');
  const [callbackSubmitted, setCallbackSubmitted] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  const fetchProduct = useCallback(async (searchName: string) => {
    // Cancel previous request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    if (!searchName.trim() || searchName.trim().length < MIN_SEARCH_LENGTH) {
      setSearchProduct(null);
      setShowCallbackForm(false);
      setIsOpen(false);
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;

    setLoading(true);
    setIsOpen(false); // Keep closed while loading
    setSearchProduct(null); // Clear old results immediately
    setShowCallbackForm(false);
    try {
      const params = {
        name: String(searchName.trim()),
        page: 1,
      };
      const productRes: SearchProductState = await searchProductAction(params);

      if (!controller.signal.aborted) {
        if (productRes.results && productRes.results.length > MAX_RESULTS) {
          productRes.results = productRes.results.slice(0, MAX_RESULTS);
        }

        const searchTermLower = searchName.trim().toLowerCase();
        let filteredResults = productRes.results || [];

        filteredResults = filteredResults.filter((result: SearchProduct) =>
          result.name.toLowerCase().includes(searchTermLower) ||
          result.brand.toLowerCase().includes(searchTermLower) ||
          result.category.toLowerCase().includes(searchTermLower)
        );

        const hasResults = filteredResults.length > 0;
        setSearchProduct({
          ...productRes,
          results: filteredResults
        });
        setShowCallbackForm(!hasResults && searchName.trim().length >= MIN_SEARCH_LENGTH);
        setIsOpen(true);
      }
    } catch (error) {
      if (!controller.signal.aborted) {
        console.error('Search error:', error);
        setSearchProduct(null);
        setShowCallbackForm(false);
        setIsOpen(false);
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchProduct(name);
    }, DEBOUNCE_MS);

    return () => {
      clearTimeout(timeoutId);
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [name, fetchProduct]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  const handleProduct = useCallback((category: string, brand: string, id: number, productSlug: string) => {
    router.push(`/${category}/${productSlug}`)
    setSearchProduct(null)
    setIsOpen(false)
    setName('')
    setShowCallbackForm(false)
    setCallbackSubmitted(false)
  }, [router]);

  const handlePriceCheck = useCallback(() => {
    if (searchProduct?.results?.[highlightedIndex]) {
      const { category, brand, id, slug } = searchProduct.results[highlightedIndex];
      handleProduct(category, brand, id, slug);
    }
  }, [searchProduct, highlightedIndex, handleProduct]);

  const handleCallbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Integrate with your callback API
    console.log('Callback requested for:', name, 'Mobile:', mobileNumber);
    setCallbackSubmitted(true);
    setTimeout(() => {
      setIsOpen(false);
      setShowCallbackForm(false);
      setCallbackSubmitted(false);
      setMobileNumber('');
      setName('');
    }, 2000);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        resultsContainerRef.current &&
        !resultsContainerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!searchProduct?.results?.length) return;

    if (e.key === 'Enter' && searchProduct.results[highlightedIndex]) {
      e.preventDefault();
      const { category, brand, id, slug } = searchProduct.results[highlightedIndex];
      handleProduct(category, brand, id, slug);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev: number) =>
        prev < searchProduct.results!.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev: number) => (prev > 0 ? prev - 1 : prev));
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    if (searchProduct?.results?.length) {
      setHighlightedIndex(0);
    } else {
      setHighlightedIndex(-1);
    }
  }, [searchProduct]);

  return (
    <div className="search-box-container" ref={resultsContainerRef}>
      <span className="icon">
        {loading ? (
          <FontAwesomeIcon icon={faSpinner} spin />
        ) : (
          <FontAwesomeIcon icon={faMagnifyingGlass} />
        )}
      </span>
      <input
        type="text"
        placeholder="Search products"
        value={name}
        onChange={(e) => {
          const value = e.target.value;
          setName(value);
          // Close dropdown if user clears input below minimum length
          if (value.trim().length < MIN_SEARCH_LENGTH) {
            setIsOpen(false);
            setShowCallbackForm(false);
            setSearchProduct(null);
          }
        }}
        onKeyDown={handleKeyDown}
        onFocus={() => {
          // Only open if we have data to show and minimum length met
          if (name.trim().length >= MIN_SEARCH_LENGTH && (searchProduct?.results?.length || showCallbackForm)) {
            setIsOpen(true);
          }
        }}
        autoComplete="off"
      />
      <button onClick={handlePriceCheck} disabled={loading}>
        Price Check
      </button>

      {isOpen && searchProduct?.results && searchProduct.results.length > 0 && (
        <div className="search-results-dropdown">
          <ul>
            {searchProduct.results.map((result: SearchProduct, index: number) => (
              <li
                key={result.id}
                className={highlightedIndex === index ? 'selected' : ''}
                onClick={() => handleProduct(result.category, result.brand, result.id, result.slug)}
              >
                <div className="result-item">
                  {result.image && (
                    <div className="result-image">
                      <Image
                        src={result.image}
                        alt={result.name}
                        fill
                        sizes="40px"
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="result-info">
                    <span className="result-name">{result.name}</span>
                    <span className="result-meta">{result.brand} • {result.category}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Callback Modal */}
      {showCallbackForm && (
        <Portal>
          <div className="callback-modal-overlay" onClick={() => setShowCallbackForm(false)}>
            <div className="callback-modal" onClick={(e) => e.stopPropagation()}>
              {callbackSubmitted ? (
                <div className="callback-success">
                  <div className="success-icon">✓</div>
                  <p>Thank you! We will call you shortly.</p>
                </div>
              ) : (
                <>
                  <button className="modal-close" onClick={() => setShowCallbackForm(false)}>×</button>
                  <h3 className="callback-title">Can&apos;t find your device?</h3>
                  <p className="callback-subtitle">Enter your mobile number and we&apos;ll help you find it</p>
                  <form onSubmit={handleCallbackSubmit}>
                    <div className="callback-input-wrapper">
                      <FontAwesomeIcon icon={faPhone} className="callback-icon" />
                      <input
                        type="tel"
                        placeholder="Enter mobile number"
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        pattern="[0-9]{10}"
                        maxLength={10}
                        autoFocus
                        required
                      />
                    </div>
                    <button type="submit" className="callback-btn">
                      Request Callback
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </Portal>
      )}
    </div>
  )
}
