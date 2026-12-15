'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'
import "./newheader.scss"
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLocationDot, faMagnifyingGlass, faTruckFast, faHeadset, faPhone, faBars, faXmark, faChevronDown, faHandshake, faUser, faArrowRightFromBracket, faChevronRight, faMobileScreen, faScrewdriverWrench, faSpinner } from "@fortawesome/free-solid-svg-icons";
import { signOut } from 'next-auth/react';
import Link from "next/link";
import { searchProductAction } from '@/app/api/product/products';
import { SearchProduct, SearchProductState } from '@/app/states/productState';
import { useRouter } from 'next/navigation'
import { useCity } from '@/context/CityContext'
import { useSession } from 'next-auth/react';
import { Login } from '../Login/Login';
import { Portal } from '../Portal/Portal';
import dynamic from "next/dynamic";

const CityModal = dynamic(
    () => import("../CityModal/CityModal").then((mod) => mod.CityModal),
    { ssr: false }
);

const MAX_RESULTS = 6;
const DEBOUNCE_MS = 300;
const MIN_SEARCH_LENGTH = 2;

export const NewHeader = () => {
    const { data: session, status } = useSession();
    const [loginOpen, setLoginOpen] = useState(false);
    const router = useRouter();
    // const pathname = usePathname();
    // const isHomePage = pathname === '/';
    const { selectedCity, setSelectedCity, cities, detectedCity, isDetecting, autoDetectLocation } = useCity();
    const [cityModalOpen, setCityModalOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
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
    const [mounted, setMounted] = useState(false);
    // Dropdown states reserved for future interactive menu functionality
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [sellDropdownOpen] = useState(false);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [repairDropdownOpen] = useState(false);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [moreDropdownOpen] = useState(false);
    const [mobileSellOpen, setMobileSellOpen] = useState(false);
    const [mobileRepairOpen, setMobileRepairOpen] = useState(false);
    const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
    const sellDropdownRef = useRef<HTMLDivElement>(null);
    const repairDropdownRef = useRef<HTMLDivElement>(null);
    const moreDropdownRef = useRef<HTMLDivElement>(null);
    const [scrolled, setScrolled] = useState(false);

    const dropdownRef = useRef<HTMLDivElement>(null);


    useEffect(() => {
        setMounted(true);
    }, []);

    const fetchProduct = useCallback(async (searchName: string) => {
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
        setIsOpen(false);
        setSearchProduct(null);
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

    useEffect(() => {
        return () => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
        };
    }, []);

    useEffect(() => {
        setMobileMenuOpen(false);
        setMobileSearchOpen(false);
    }, [router]);

    const handleProduct = useCallback((category: string, brand: string, id: number, productSlug: string) => {
        router.push(`/${category}/${productSlug}`)
        setSearchProduct(null)
        setIsOpen(false)
        setName('')
        setShowCallbackForm(false)
        setCallbackSubmitted(false)
    }, [router]);

    const handleCallbackSubmit = (e: React.FormEvent) => {
        e.preventDefault();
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
                setIsOpen(false)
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

    const handleDetectLocation = useCallback(async () => {
        const detected = await autoDetectLocation();
        if (detected) {
            setCityModalOpen(false);
        }
    }, [autoDetectLocation]);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            if (
                mobileSearchOpen &&
                dropdownRef.current &&
                !dropdownRef.current.contains(e.target as Node)
            ) {
                setMobileSearchOpen(false);
            }
        };

        document.addEventListener("click", handleClick);

        return () => {
            document.removeEventListener("click", handleClick);
        };
    }, [mobileSearchOpen]);

    return (
        <div className='header-container' ref={resultsContainerRef}>
            <div className="header-support-container">
                <div className="w-full px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <div className="support-left">
                        <Link onClick={() => { setLoginOpen(false) }} href="/track-order" className="support-link">
                            <FontAwesomeIcon icon={faTruckFast} className="icon-small" />
                            <span>TRACK ORDER</span>
                        </Link>
                        <span className="divider">|</span>
                        <Link onClick={() => { setLoginOpen(false) }} href="/contact-us" className="support-link">
                            <FontAwesomeIcon icon={faHeadset} className="support-link" />
                            <span>CONTACT SUPPORT</span>
                        </Link>
                    </div>
                    <div className="support-right" onClick={() => { setCityModalOpen(true); setLoginOpen(false) }} style={{ cursor: 'pointer' }}>
                        <FontAwesomeIcon icon={faLocationDot} className="icon-small" />
                        {isDetecting ? (
                            <span>Detecting...</span>
                        ) : selectedCity ? (
                            <span>
                                {selectedCity.name.toUpperCase()}
                            </span>
                        ) : (
                            <span>SELECT CITY</span>
                        )}
                    </div>
                </div>
            </div>
            <div className={`main-header-container ${scrolled ? "scrolled" : ""}`}>
                <div className="w-full px-2 sm:px-6 lg:px-8 flex justify-between items-center">
                    <div className="main-left-container">
                        <Link
                            onClick={() => setLoginOpen(false)}
                            href="/"
                            className="logo-link"
                        >
                            {/* Desktop Logo */}
                            <Image
                                src="/images/sns-lg.webp"
                                alt="SellNService"
                                className="logo-image desktop-logo"
                                width={62}
                                height={62}
                            />

                            {/* Mobile Logo */}
                            {/* <Image
                                src="/images/phone_logo.png"
                                alt="SellNService"
                                className=" mobile-logo"
                                width={62}
                                height={62}
                            /> */}
                        </Link>
                        <nav className="nav-links">
                            <div className="nav-dropdown" ref={sellDropdownRef}>
                                <button className="nav-dropdown-trigger">
                                    Sell Product
                                    <FontAwesomeIcon icon={faChevronDown} className="dropdown-icon" />
                                </button>
                                <div className="nav-dropdown-menu">
                                    <Link
                                        onClick={() => {
                                            setLoginOpen(false);
                                        }}
                                        href="/sell-phones"
                                        className="dropdown-link">Sell Phone
                                    </Link>
                                    <Link
                                        onClick={() => {
                                            setLoginOpen(false);
                                        }}
                                        href="/sell-laptops"
                                        className="dropdown-link">
                                        Sell Laptop
                                    </Link>
                                    <Link
                                        onClick={() => {
                                            setLoginOpen(false);
                                        }}
                                        href="/sell-watches"
                                        className="dropdown-link">
                                        Sell Watch
                                    </Link>
                                    <Link
                                        onClick={() => {
                                            setLoginOpen(false);
                                        }}
                                        href="/sell-tablets"
                                        className="dropdown-link">
                                        Sell Tablet
                                    </Link>
                                </div>
                            </div>
                            <div className="nav-dropdown" ref={repairDropdownRef}>
                                <button className="nav-dropdown-trigger">
                                    Repair Product
                                    <FontAwesomeIcon icon={faChevronDown} className="dropdown-icon" />
                                </button>
                                <div className="nav-dropdown-menu">
                                    <Link
                                        onClick={() => {
                                            setLoginOpen(false);
                                        }}
                                        href="/repair-phones"
                                        className="dropdown-link">
                                        Repair Phone
                                    </Link>
                                    <Link
                                        onClick={() => {
                                            setLoginOpen(false);
                                        }}
                                        href="/repair-tablets"
                                        className="dropdown-link">
                                        Repair Tablet
                                    </Link>
                                </div>
                            </div>
                            <Link onClick={() => { setLoginOpen(false) }} href="/be-partner" className="nav-link">Be Partner</Link>
                            <div className="nav-dropdown" ref={moreDropdownRef}>
                                <button className="nav-dropdown-trigger">
                                    More
                                    <FontAwesomeIcon icon={faChevronDown} className="dropdown-icon" />
                                </button>
                                <div className="nav-dropdown-menu">
                                    <Link
                                        onClick={() => {
                                            setLoginOpen(false);
                                        }}
                                        href="/about"
                                        className="dropdown-link">
                                        About
                                    </Link>
                                    <Link
                                        onClick={() => {
                                            setLoginOpen(false);
                                        }}
                                        href="/contact-us"
                                        className="dropdown-link">
                                        Contact Us
                                    </Link>
                                    <Link
                                        onClick={() => {
                                            setLoginOpen(false);
                                        }}
                                        href="/blogs"
                                        className="dropdown-link">
                                        Blogs
                                    </Link>
                                    <Link
                                        onClick={() => {
                                            setLoginOpen(false);
                                        }}
                                        href="/p"
                                        className="dropdown-link">
                                        Pages
                                    </Link>
                                </div>
                            </div>
                        </nav>
                    </div>
                    <div className="main-right-container">
                        {/* {!isHomePage && ( */}
                        <button
                            className="mobile-search-toggle"
                            onClick={(e) => {
                                e.stopPropagation();
                                setMobileSearchOpen(!mobileSearchOpen);
                            }}
                            aria-label="Toggle search"
                        >
                            <FontAwesomeIcon icon={mobileSearchOpen ? faXmark : faMagnifyingGlass} />
                        </button>
                        {/* )} */}

                        <div className="search-box">
                            <span className="icon">
                                {loading ? (
                                    <FontAwesomeIcon icon={faSpinner} spin className="icon-design" />
                                ) : (
                                    <FontAwesomeIcon icon={faMagnifyingGlass} className="icon-design" />
                                )}
                            </span>
                            <input
                                type="text"
                                placeholder="Search model..."
                                value={name}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    setName(value);
                                    if (value.trim().length < MIN_SEARCH_LENGTH) {
                                        setIsOpen(false);
                                        setShowCallbackForm(false);
                                        setSearchProduct(null);
                                    }
                                }}
                                onKeyDown={handleKeyDown}
                                onFocus={() => {
                                    if (name.trim().length >= MIN_SEARCH_LENGTH && (searchProduct?.results?.length || showCallbackForm)) {
                                        setIsOpen(true);
                                    }
                                }}
                                autoComplete="off"
                            />
                            {isOpen && searchProduct?.results && searchProduct.results.length > 0 && (
                                <div className="header-search-dropdown">
                                    <ul>
                                        {searchProduct.results.map((result: SearchProduct, index: number) => (
                                            <li
                                                key={result.id}
                                                className={highlightedIndex === index ? 'selected' : ''}
                                                onClick={() => handleProduct(result.category, result.brand, result.id, result.slug)}
                                            >
                                                <div className="header-result-item">
                                                    {result.image && (
                                                        <div className="header-result-image">
                                                            <Image
                                                                src={result.image}
                                                                alt={result.name}
                                                                fill
                                                                sizes="32px"
                                                                loading="lazy"
                                                            />
                                                        </div>
                                                    )}
                                                    <div className="header-result-info">
                                                        <span className="header-result-name">{result.name}</span>
                                                        <span className="header-result-meta">{result.brand} • {result.category}</span>
                                                    </div>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>

                        {showCallbackForm && (
                            <Portal>
                                <div className="header-callback-modal-overlay" onClick={() => setShowCallbackForm(false)}>
                                    <div className="header-callback-modal" onClick={(e) => e.stopPropagation()}>
                                        {callbackSubmitted ? (
                                            <div className="header-modal-success">
                                                <div className="success-icon">✓</div>
                                                <p>Thank you! We will call you shortly.</p>
                                            </div>
                                        ) : (
                                            <>
                                                <button className="modal-close" onClick={() => setShowCallbackForm(false)}>×</button>
                                                <h3 className="modal-title">Can&apos;t find your device?</h3>
                                                <p className="modal-subtitle">Enter your mobile number and we&apos;ll help you find it</p>
                                                <form onSubmit={handleCallbackSubmit}>
                                                    <div className="modal-input-wrapper">
                                                        <FontAwesomeIcon icon={faPhone} className="modal-icon" />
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
                                                    <button type="submit" className="modal-submit-btn">
                                                        Request Callback
                                                    </button>
                                                </form>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </Portal>
                        )}

                        {mounted && (
                            <>
                                {/* Desktop Login Button - hidden on mobile */}
                                <div className="desktop-login-btn">
                                    <Login
                                        session={session} status={status}
                                        isOpen={loginOpen}
                                        onOpen={() => setLoginOpen(true)}
                                        onClose={() => setLoginOpen(false)}
                                        onMenuClose={() => setMobileMenuOpen(false)}
                                    />
                                </div>

                                {session?.user && (
                                    <Link
                                        href="/profile"
                                        className="mobile-user-icon"
                                        aria-label="Go to profile"
                                    >
                                        <FontAwesomeIcon icon={faUser} />
                                    </Link>
                                )}
                            </>
                        )}

                        <button
                            className="mobile-menu-toggle"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            <FontAwesomeIcon icon={mobileMenuOpen ? faXmark : faBars} />
                        </button>
                    </div>
                </div>
            </div>

            <CityModal
                isOpen={cityModalOpen}
                onClose={() => setCityModalOpen(false)}
                cities={cities}
                selectedCity={selectedCity}
                onSelectCity={setSelectedCity}
                onDetectLocation={handleDetectLocation}
                isDetecting={isDetecting}
                detectedCity={detectedCity}
            />

            {mobileSearchOpen && (
                <div ref={dropdownRef} className="mobile-search-dropdown">
                    <div className="mobile-search-box">
                        <div className="search-input-wrapper">
                            <FontAwesomeIcon
                                icon={faMagnifyingGlass}
                                className="mobile-search-icon"
                            />

                            <input
                                type="text"
                                placeholder="Search model..."
                                value={name}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    setName(value);

                                    if (value.trim().length >= MIN_SEARCH_LENGTH) {
                                        fetchProduct(value);
                                    } else {
                                        setSearchProduct(null);
                                        setIsOpen(false);
                                    }
                                }}
                                autoFocus
                                autoComplete="off"
                            />
                        </div>
                    </div>
                    {isOpen && searchProduct?.results && searchProduct.results.length > 0 && (
                        <div className="mobile-search-results">
                            <ul>
                                {searchProduct.results.map((result: SearchProduct) => (
                                    <li
                                        key={result.id}
                                        onClick={() => {
                                            handleProduct(result.category, result.brand, result.id, result.slug);
                                            setMobileSearchOpen(false);
                                        }}
                                    >
                                        <div className="mobile-result-item">
                                            {result.image && (
                                                <div className="mobile-result-image">
                                                    <Image
                                                        src={result.image}
                                                        alt={result.name}
                                                        fill
                                                        sizes="40px"
                                                        loading="lazy"
                                                    />
                                                </div>
                                            )}
                                            <div className="mobile-result-info">
                                                <span className="mobile-result-name">{result.name}</span>
                                                <span className="mobile-result-meta">{result.brand} • {result.category}</span>
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                    {isOpen && searchProduct?.results?.length === 0 && name.trim().length >= MIN_SEARCH_LENGTH && (
                        <div className="mobile-no-results">
                            <p>No results found for &quot;{name}&quot;</p>
                        </div>
                    )}
                </div>
            )}

            {mobileMenuOpen && (
                <div className="mobile-menu-overlay" onClick={() => setMobileMenuOpen(false)}>
                    <nav className="mobile-menu" onClick={(e) => e.stopPropagation()}>
                        <div className="mobile-menu-header">
                            {/* <span className="mobile-menu-title">    SELLNSERVICE</span> */}
                            <Image src="/images/sns-lg.webp" alt="SellNService" width={100} height={80} priority />

                            <button
                                className="mobile-menu-close"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                <FontAwesomeIcon icon={faXmark} />
                            </button>
                        </div>

                        {/* Compact User Profile Section */}
                        {session?.user ? (
                            <Link
                                href="/profile"
                                className="mobile-menu-user-section"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                <div className="mobile-user-avatar">
                                    <FontAwesomeIcon icon={faUser} />
                                </div>

                                <div className="mobile-user-info">
                                    <span className="mobile-user-name">
                                        {session.user.name?.split(' ')[0] || 'User'}
                                    </span>

                                    <span className="mobile-user-email">
                                        {session.user.email}
                                    </span>
                                </div>
                            </Link>
                        ) : (
                            <div className="mobile-menu-login-section">
                                <div >
                                    <Login session={session} status={status}
                                        isOpen={loginOpen}
                                        onOpen={() => setLoginOpen(true)}
                                        onClose={() => setLoginOpen(false)}
                                        onMenuClose={() => setMobileMenuOpen(false)}
                                    />
                                </div>
                            </div>
                        )}

                        <div className="mobile-menu-links">
                            {/* Sell Product Collapsible Section */}
                            <div className="mobile-menu-collapsible-section">
                                <button
                                    className="mobile-menu-collapsible-header"
                                    onClick={() => setMobileSellOpen(!mobileSellOpen)}
                                >
                                    <FontAwesomeIcon icon={faMobileScreen} className="mobile-menu-section-icon" />
                                    <span>Sell Product</span>
                                    <FontAwesomeIcon
                                        icon={faChevronRight}
                                        className={`mobile-menu-chevron ${mobileSellOpen ? 'rotated' : ''}`}
                                    />
                                </button>
                                {mobileSellOpen && (
                                    <div className="mobile-menu-collapsible-content">
                                        <Link
                                            href="/sell-phones"
                                            className="mobile-menu-link compact"
                                            onClick={() => {
                                                setMobileMenuOpen(false);
                                                setMobileMoreOpen(false);
                                                setLoginOpen(false);
                                            }}
                                        >
                                            Phone
                                        </Link>
                                        <Link
                                            href="/sell-laptops"
                                            className="mobile-menu-link compact"
                                            onClick={() => {
                                                setMobileMenuOpen(false);
                                                setMobileMoreOpen(false);
                                                setLoginOpen(false);
                                            }}
                                        >
                                            Laptop
                                        </Link>
                                        <Link
                                            href="/sell-watches"
                                            className="mobile-menu-link compact"
                                            onClick={() => {
                                                setMobileMenuOpen(false);
                                                setMobileMoreOpen(false);
                                                setLoginOpen(false);
                                            }}
                                        >
                                            Watch
                                        </Link>
                                        <Link
                                            href="/sell-tablets"
                                            className="mobile-menu-link compact"
                                            onClick={() => {
                                                setMobileMenuOpen(false);
                                                setMobileMoreOpen(false);
                                                setLoginOpen(false);
                                            }}
                                        >
                                            Tablet
                                        </Link>
                                    </div>
                                )}
                            </div>

                            {/* Repair Product Collapsible Section */}
                            <div className="mobile-menu-collapsible-section">
                                <button
                                    className="mobile-menu-collapsible-header"
                                    onClick={() => setMobileRepairOpen(!mobileRepairOpen)}
                                >
                                    <FontAwesomeIcon icon={faScrewdriverWrench} className="mobile-menu-section-icon" />
                                    <span>Repair Product</span>
                                    <FontAwesomeIcon
                                        icon={faChevronRight}
                                        className={`mobile-menu-chevron ${mobileRepairOpen ? 'rotated' : ''}`}
                                    />
                                </button>
                                {mobileRepairOpen && (
                                    <div className="mobile-menu-collapsible-content">
                                        <Link
                                            href="/repair-phones"
                                            className="mobile-menu-link compact"
                                            onClick={() => {
                                                setMobileMenuOpen(false);
                                                setMobileMoreOpen(false);
                                                setLoginOpen(false);
                                            }}
                                        >
                                            Phone
                                        </Link>
                                        <Link
                                            href="/repair-tablets"
                                            className="mobile-menu-link compact"
                                            onClick={() => {
                                                setMobileMenuOpen(false);
                                                setMobileMoreOpen(false);
                                                setLoginOpen(false);
                                            }}
                                        >
                                            Tablet
                                        </Link>
                                    </div>
                                )}
                            </div>

                            {/* Quick Links */}
                            <Link href="/be-partner" className="mobile-menu-link" onClick={() => setMobileMenuOpen(false)}>
                                <FontAwesomeIcon icon={faHandshake} className="mobile-menu-icon" />
                                Be Partner
                            </Link>

                            {/* More Collapsible Section */}
                            <div className="mobile-menu-collapsible-section">
                                <button
                                    className="mobile-menu-collapsible-header"
                                    onClick={() => setMobileMoreOpen(!mobileMoreOpen)}
                                >
                                    <span>More</span>
                                    <FontAwesomeIcon
                                        icon={faChevronRight}
                                        className={`mobile-menu-chevron ${mobileMoreOpen ? 'rotated' : ''}`}
                                    />
                                </button>
                                {mobileMoreOpen && (
                                    <div className="mobile-menu-collapsible-content">
                                        <Link
                                            href="/about"
                                            className="mobile-menu-link compact"
                                            onClick={() => {
                                                setMobileMenuOpen(false);
                                                setMobileMoreOpen(false);
                                                setLoginOpen(false);
                                            }}
                                        >
                                            About
                                        </Link>
                                        <Link
                                            href="/contact-us"
                                            className="mobile-menu-link compact"
                                            onClick={() => {
                                                setMobileMenuOpen(false);
                                                setMobileMoreOpen(false);
                                                setLoginOpen(false);
                                            }}
                                        >
                                            Contact Us
                                        </Link>
                                        <Link
                                            href="/blogs"
                                            className="mobile-menu-link compact"
                                            onClick={() => {
                                                setMobileMenuOpen(false);
                                                setMobileMoreOpen(false);
                                                setLoginOpen(false);
                                            }}
                                        >
                                            Blogs
                                        </Link>
                                        {session?.user && (
                                            <>
                                                <Link
                                                    href="/profile"
                                                    className="mobile-menu-link compact"
                                                    onClick={() => {
                                                        setMobileMenuOpen(false);
                                                        setMobileMoreOpen(false);
                                                        setLoginOpen(false);
                                                    }}
                                                >
                                                    My Profile
                                                </Link>
                                                <Link
                                                    href="/track-order"
                                                    className="mobile-menu-link compact"
                                                    onClick={() => {
                                                        setMobileMenuOpen(false);
                                                        setMobileMoreOpen(false);
                                                        setLoginOpen(false);
                                                    }}
                                                >
                                                    Track Order
                                                </Link>
                                            </>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="mobile-menu-footer compact">
                            <button
                                className="mobile-menu-city-btn"
                                onClick={() => {
                                    setMobileMenuOpen(false);
                                    setCityModalOpen(true);
                                }}
                            >
                                <FontAwesomeIcon icon={faLocationDot} />
                                {selectedCity ? selectedCity.name : 'Select City'}
                            </button>
                            {session?.user && (
                                <button
                                    className="mobile-menu-logout-btn"
                                    onClick={() => signOut({ callbackUrl: '/' })}
                                >
                                    <FontAwesomeIcon icon={faArrowRightFromBracket} />
                                    Logout
                                </button>
                            )}
                        </div>
                    </nav>
                </div>
            )}
        </div>
    )
}