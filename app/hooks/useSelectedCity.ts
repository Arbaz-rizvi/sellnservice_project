import { useState, useEffect, useCallback } from "react";
import { LocationState, Location } from "../states/questionnaireState";
import { getCitiesAction } from "../api/cities/cities";
import { decryptData, encryptData } from "../utils/encryption";

export const useSelectedCity = () => {
    const [selectedCity, setSelectedCity] = useState<Location | null>(null);
    const [cities, setCities] = useState<Location[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    const fetchCities = useCallback(async () => {
        try {
            setLoading(true);
            const { results, error }: LocationState = await getCitiesAction();
            if (results) {
                setCities(results);
            } else if (error) {
                setError(error);
            }
        } catch (err) {
            console.error("Error fetching cities:", err);
            setError("Failed to load cities");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
  if (typeof window !== "undefined") {
    const storedCity = localStorage.getItem("selectedCity");
    if (storedCity) {
      const decryptedCity = decryptData<Location>(storedCity);
      if (decryptedCity) setSelectedCity(decryptedCity);
    }
  }
}, []);

useEffect(() => {
  if (selectedCity && typeof window !== "undefined") {
    localStorage.setItem("selectedCity", encryptData(selectedCity));
  }
}, [selectedCity]);

    useEffect(() => {
        fetchCities();
    }, [fetchCities]);

    return {
        selectedCity,
        setSelectedCity,
        cities,
        loading,
        error,
    };
};
