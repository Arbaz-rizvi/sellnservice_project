"use client";
import React, { Dispatch, SetStateAction } from "react";
import { LocationModal } from "../LocationModal/LocationModal";
import { useSelectedCity } from "@/app/hooks/useSelectedCity";
import "./locationselect.scss"

interface LocationSelectProps {
  setCityModal: Dispatch<SetStateAction<boolean>>;
  cityModal: boolean;
  setMenuOpened: Dispatch<SetStateAction<boolean>>;
}

export default function LocationSelect({ setCityModal, cityModal, setMenuOpened }: LocationSelectProps) {
  // const [cityModal, setCityModal] = useState<boolean>(false);
  const { selectedCity, setSelectedCity, cities, } = useSelectedCity();

  const handleCloseCityModal = () => setCityModal(false);

  // const handleCityOpenModal = () => setCityModal(true);

  const handleCityOpenModal = () => {
    setCityModal(true);
    setMenuOpened(false);
  };

  return (
    <>
      <LocationModal isOpen={cityModal} closeModal={handleCloseCityModal} selectedCity={selectedCity} setSelectedCity={setSelectedCity} cities={cities} />
      <div onClick={handleCityOpenModal}>
        <p className="location-select-text" >{selectedCity ? selectedCity.name : "Select City"}</p>
      </div>
    </>
  );
};
