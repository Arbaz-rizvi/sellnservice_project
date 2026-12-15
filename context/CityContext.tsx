'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
  ReactNode,
} from 'react';
import { Location } from '@/app/states/questionnaireState';
import { getCitiesAction } from '@/app/api/cities/cities';
import { decryptData, encryptData } from '@/app/utils/encryption';

// ─── Types ────────────────────────────────────────────────────────────────────

interface GeolocationPosition {
  coords: { latitude: number; longitude: number };
}

interface CityContextType {
  selectedCity: Location | null;
  setSelectedCity: (city: Location | null) => void;
  detectedCity: Location | null;
  cities: Location[];
  isDetecting: boolean;
  loading: boolean;
  getCityPriceMultiplier: () => number;
  autoDetectLocation: () => Promise<Location | null>;
  isCitySupported: (cityName: string) => boolean;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const CITIES_CACHE_KEY = 'sns_cities_v1';
const CITIES_CACHE_TTL = 30 * 60 * 1000; // 30 minutes
const SELECTED_CITY_KEY = 'selectedCity';
const MAX_DETECTION_RADIUS_KM = 100;

// Static lookup — never changes, no need to fetch coordinates
const CITY_COORDINATES: Record<string, { lat: number; lng: number }> = {
  delhi:      { lat: 28.6139, lng: 77.2090 },
  'new delhi':{ lat: 28.6139, lng: 77.2090 },
  gurgaon:    { lat: 28.4595, lng: 77.0266 },
  gurugram:   { lat: 28.4595, lng: 77.0266 },
  noida:      { lat: 28.5355, lng: 77.3910 },
  faridabad:  { lat: 28.4089, lng: 77.3178 },
  mumbai:     { lat: 19.0760, lng: 72.8777 },
  pune:       { lat: 18.5204, lng: 73.8567 },
  bangalore:  { lat: 12.9716, lng: 77.5946 },
  bengaluru:  { lat: 12.9716, lng: 77.5946 },
  hyderabad:  { lat: 17.3850, lng: 78.4867 },
  chennai:    { lat: 13.0827, lng: 80.2707 },
  kolkata:    { lat: 22.5726, lng: 88.3639 },
  ahmedabad:  { lat: 23.0225, lng: 72.5714 },
  jaipur:     { lat: 26.9124, lng: 75.7873 },
  lucknow:    { lat: 26.8467, lng: 80.9462 },
  chandigarh: { lat: 30.7333, lng: 76.7794 },
  indore:     { lat: 22.7196, lng: 75.8577 },
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// sessionStorage cache — only runs client-side
function readCitiesCache(): Location[] | null {
  try {
    const raw = sessionStorage.getItem(CITIES_CACHE_KEY);
    if (!raw) return null;
    const { data, ts } = JSON.parse(raw) as { data: Location[]; ts: number };
    if (Date.now() - ts > CITIES_CACHE_TTL) {
      sessionStorage.removeItem(CITIES_CACHE_KEY);
      return null;
    }
    return data;
  } catch {
    return null;
  }
}

function writeCitiesCache(cities: Location[]): void {
  try {
    sessionStorage.setItem(CITIES_CACHE_KEY, JSON.stringify({ data: cities, ts: Date.now() }));
  } catch {
    // sessionStorage full or unavailable — silently skip
  }
}

function findNearestCity(lat: number, lng: number, cities: Location[]): Location | null {
  let nearest: Location | null = null;
  let minDist = Infinity;

  for (const city of cities) {
    const coords = CITY_COORDINATES[city.name.toLowerCase()];
    if (!coords) continue;
    const dist = haversineKm(lat, lng, coords.lat, coords.lng);
    if (dist < minDist) {
      minDist = dist;
      nearest = city;
    }
  }

  return nearest && minDist <= MAX_DETECTION_RADIUS_KM ? nearest : null;
}

// ─── Context ──────────────────────────────────────────────────────────────────

const CityContext = createContext<CityContextType | undefined>(undefined);

const SSR_FALLBACK: CityContextType = {
  selectedCity: null,
  setSelectedCity: () => {},
  detectedCity: null,
  cities: [],
  isDetecting: false,
  loading: false,
  getCityPriceMultiplier: () => 1,
  autoDetectLocation: async () => null,
  isCitySupported: () => false,
};

// ─── Provider ─────────────────────────────────────────────────────────────────

export function CityProvider({ children }: { children: ReactNode }) {
  const [selectedCity, setSelectedCityState] = useState<Location | null>(null);
  const [cities, setCities] = useState<Location[]>([]);
  const [detectedCity, setDetectedCity] = useState<Location | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [loading, setLoading] = useState(false);

  // Prevent duplicate in-flight fetches (e.g. StrictMode double-mount)
  const fetchingRef = useRef(false);
  // Prevent geolocation running twice when cities + selectedCity both change
  const detectionDoneRef = useRef(false);

  // ── Fetch cities (cached) ──────────────────────────────────────────────────
  const fetchCities = useCallback(async (): Promise<Location[]> => {
    // 1. Return from sessionStorage if fresh
    const cached = readCitiesCache();
    if (cached) {
      setCities(cached);
      return cached;
    }

    // 2. Deduplicate concurrent calls
    if (fetchingRef.current) return [];
    fetchingRef.current = true;

    try {
      setLoading(true);
      const { results } = await getCitiesAction();
      if (results) {
        setCities(results);
        writeCitiesCache(results);
        return results;
      }
    } catch (err) {
      console.error('[CityProvider] fetchCities error:', err);
    } finally {
      setLoading(false);
      fetchingRef.current = false;
    }
    return [];
  }, []); // stable — no deps change this logic

  // ── Geolocation ───────────────────────────────────────────────────────────
  const autoDetectLocation = useCallback(async (): Promise<Location | null> => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) return null;

    setIsDetecting(true);
    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) =>
        navigator.geolocation.getCurrentPosition(
          (p) => resolve({ coords: { latitude: p.coords.latitude, longitude: p.coords.longitude } }),
          reject,
          { timeout: 10000, enableHighAccuracy: false },
        ),
      );

      // Reuse already-fetched cities; only fetch if empty
      const available = cities.length > 0 ? cities : await fetchCities();
      const detected = findNearestCity(position.coords.latitude, position.coords.longitude, available);

      if (detected) {
        setDetectedCity(detected);
        return detected;
      }
    } catch {
      // User denied permission or timed out — not an error worth logging
    } finally {
      setIsDetecting(false);
    }
    return null;
  }, [cities, fetchCities]);

  // ── Persist selected city ─────────────────────────────────────────────────
  const setSelectedCity = useCallback((city: Location | null) => {
    setSelectedCityState(city);
    if (typeof window === 'undefined') return;
    if (city) {
      localStorage.setItem(SELECTED_CITY_KEY, encryptData(city));
    } else {
      localStorage.removeItem(SELECTED_CITY_KEY);
    }
  }, []);

  // ── On mount: restore persisted city ──────────────────────────────────────
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const raw = localStorage.getItem(SELECTED_CITY_KEY);
    if (!raw) return;
    const city = decryptData<Location>(raw);
    if (city) {
      setSelectedCityState(city);
      detectionDoneRef.current = true; // skip geolocation if we already have a city
    }
  }, []);

  // ── On mount: fetch cities (uses cache, runs once) ─────────────────────────
  useEffect(() => {
    fetchCities();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Auto-detect only when: cities loaded, no city chosen yet ──────────────
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      cities.length === 0 ||
      selectedCity ||
      detectionDoneRef.current
    ) return;

    detectionDoneRef.current = true;
    autoDetectLocation().then((detected) => {
      if (detected) setSelectedCityState(detected);
    });
  }, [cities, selectedCity, autoDetectLocation]);

  // ── Derived helpers ───────────────────────────────────────────────────────
  const getCityPriceMultiplier = useCallback(
    () => selectedCity?.weightage ?? 1,
    [selectedCity],
  );

  const isCitySupported = useCallback(
    (cityName: string) =>
      cities.some((c) => c.name.toLowerCase() === cityName.toLowerCase()),
    [cities],
  );

  return (
    <CityContext.Provider
      value={{
        selectedCity,
        setSelectedCity,
        detectedCity,
        cities,
        isDetecting,
        loading,
        getCityPriceMultiplier,
        autoDetectLocation,
        isCitySupported,
      }}
    >
      {children}
    </CityContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useCity(): CityContextType {
  const context = useContext(CityContext);

  // SSR: context doesn't exist yet — return safe defaults instead of throwing
  if (context === undefined) {
    if (typeof window === 'undefined') return SSR_FALLBACK;
    throw new Error('useCity must be used within a <CityProvider>');
  }

  return context;
}
