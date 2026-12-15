'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, X, Search, Crosshair, Shield, Check } from 'lucide-react';
import Image from 'next/image';
import { Location } from '@/app/states/questionnaireState';
import './citymodal.scss';

interface CityModalProps {
  isOpen: boolean;
  onClose: () => void;
  cities: Location[];
  selectedCity: Location | null;
  onSelectCity: (city: Location) => void;
  onDetectLocation: () => Promise<void>;
  isDetecting: boolean;
  detectedCity?: Location | null;
}

export const CityModal: React.FC<CityModalProps> = ({
  isOpen,
  onClose,
  cities,
  selectedCity,
  onSelectCity,
  onDetectLocation,
  isDetecting,
  // detectedCity is passed from parent but not currently used in UI
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  detectedCity: _detectedCity,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [tempSelectedCity, setTempSelectedCity] = useState<Location | null>(selectedCity);

  // Filter cities based on search
  const filteredCities = useMemo(() => {
    if (!searchQuery.trim()) return cities;
    return cities.filter((city) =>
      city.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [cities, searchQuery]);

  // Group cities alphabetically
  const groupedCities = useMemo(() => {
    const groups: Record<string, Location[]> = {};
    filteredCities.forEach((city) => {
      const firstLetter = city.name[0].toUpperCase();
      if (!groups[firstLetter]) groups[firstLetter] = [];
      groups[firstLetter].push(city);
    });
    return groups;
  }, [filteredCities]);

  // Popular cities - only these 4 cities
  const popularCities = useMemo(() => {
    const popularNames = ['Central Delhi', 'Mumbai', 'Bangalore', 'Hyderabad'];

    const cityMap = new Map(
      cities.map(city => [city.name.toLowerCase(), city])
    );

    return popularNames
      .map(name => cityMap.get(name.toLowerCase()))
      .filter((city): city is (typeof cities)[number] => Boolean(city));
  }, [cities]);

  // City images - local downloaded images
  const getCityImage = (cityName: string): string => {
    const cityImages: Record<string, string> = {
      'central delhi': '/images/cities/delhi.jpg',
      'mumbai': '/images/cities/mumbai.jpg',
      'bangalore': '/images/cities/bangalore.jpg',
      'hyderabad': '/images/cities/hyderabad.jpg',
      'chennai': '/images/cities/chennai.jpg',
      'pune': '/images/cities/pune.jpg',
      'kolkata': '/images/cities/kolkata.jpg',
      'ahmedabad': '/images/cities/ahmedabad.jpg',
    };

    const key = cityName.toLowerCase();
    return cityImages[key] || '/images/city-placeholder.webp';
  };

  // Clear search when modal closes and reset temp selection
  useEffect(() => {
    if (!isOpen) {
      setSearchQuery('');
      setTempSelectedCity(selectedCity);
    } else {
      setTempSelectedCity(selectedCity);
    }
  }, [isOpen, selectedCity]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const handleConfirm = () => {
    if (tempSelectedCity) {
      onSelectCity(tempSelectedCity);
    }
    onClose();
  };

  const handleDetectLocation = async () => {
    await onDetectLocation();
  };

  if (!isOpen) return null;

  const sortedLetters = Object.keys(groupedCities).sort();

  console.log('Popular Cities:', popularCities);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="city-modal-backdrop"
            onClick={onClose}
          />

          {/* Modal Container */}
          <div className="city-modal-wrapper">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
              className="city-modal-container"
            >
              {/* Header */}
              <div className="city-modal-header">
                <div className="city-modal-header-content">
                  <h2 className="city-modal-title">Where are you located?</h2>
                  <p className="city-modal-subtitle">Select a city to see available services in your area.</p>
                </div>
                <button className="city-modal-close" onClick={onClose}>
                  <X size={20} />
                </button>
              </div>

              {/* Search & Location Row */}
              <div className="city-modal-search-row">
                <div className="city-modal-search-box">
                  <Search size={18} className="city-modal-search-icon" />
                  <input
                    type="text"
                    placeholder="Search for your city..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="city-modal-search-input"
                  />
                </div>
                <button
                  className="city-modal-detect-btn"
                  onClick={handleDetectLocation}
                  disabled={isDetecting}
                >
                  {isDetecting ? (
                    <>
                      <div className="city-modal-spinner" />
                      <span>Detecting...</span>
                    </>
                  ) : (
                    <>
                      <Crosshair size={16} />
                      <span>Use Current Location</span>
                    </>
                  )}
                </button>
              </div>

              {/* Popular Cities Section */}
              {!searchQuery && popularCities.length > 0 && (
                <div className="city-modal-popular-section">
                  <h3 className="city-modal-section-title">POPULAR SERVICE HUBS</h3>
                  <div className="city-modal-popular-grid">
                    {popularCities.map((city) => (
                      <PopularCityCard
                        key={city.id}
                        city={city}
                        cityImage={getCityImage(city.name)}
                        isSelected={tempSelectedCity?.id === city.id}
                        onClick={() => setTempSelectedCity(city)}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* All Cities Section */}
              <div className="city-modal-all-section">
                <h3 className="city-modal-section-title">
                  {searchQuery ? 'SEARCH RESULTS' : 'ALL SERVICE AREAS'}
                </h3>

                {sortedLetters.length > 0 ? (
                  <div className="city-modal-alphabetical-grid">
                    {sortedLetters.map((letter) => (
                      <div key={letter} className="city-modal-letter-group">
                        <span className="city-modal-letter">{letter}</span>
                        <div className="city-modal-letter-cities">
                          {groupedCities[letter].map((city) => (
                            <button
                              key={city.id}
                              className={`city-modal-city-name ${tempSelectedCity?.id === city.id ? 'selected' : ''}`}
                              onClick={() => setTempSelectedCity(city)}
                            >
                              {city.name}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="city-modal-empty">
                    <MapPin size={32} className="city-modal-empty-icon" />
                    <p>No cities found</p>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="city-modal-footer">
                <div className="city-modal-trust-badge">
                  <Shield size={16} className="city-modal-shield-icon" />
                  <span>All cities feature 100% certified technicians.</span>
                </div>
                <div className="city-modal-actions">
                  <button className="city-modal-cancel-btn" onClick={onClose}>
                    Cancel
                  </button>
                  <button
                    className="city-modal-confirm-btn"
                    onClick={handleConfirm}
                    disabled={!tempSelectedCity}
                  >
                    Confirm Selection
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

// Popular City Card Component
interface PopularCityCardProps {
  city: Location;
  cityImage: string;
  isSelected: boolean;
  onClick: () => void;
}



const PopularCityCard: React.FC<PopularCityCardProps> = ({
  city,
  cityImage,
  isSelected,
  onClick,
}) => {
  console.log(cityImage, "CityImage");

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`popular-city-card ${isSelected ? "selected" : ""}`}
    >
      <div className="popular-city-image">
        <Image
          src={cityImage}
          alt={city.name}
          fill
          sizes="150px"
          className="popular-city-img"
        />
        <div className="popular-city-overlay" />
      </div>

      <div className="popular-city-info">
        <span className="popular-city-name">{city.name}</span>
        <span className="popular-city-hubs">
          10 Service Hubs
        </span>
      </div>

      {isSelected && (
        <div className="popular-city-check">
          <Check size={14} />
        </div>
      )}
    </motion.button>
  );
};

