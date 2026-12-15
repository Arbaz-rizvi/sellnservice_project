import React from 'react'
import "./excitingoffers.scss"
import { ExcitingOfferListState } from '@/app/states/offersState';
import { OfferSlider2 } from '../ExcitingOfferSlider/OfferSlider2';

interface ExicitingOffersProps {
  exciting_offers: ExcitingOfferListState;
}

export const ExicitingOffers = ({ exciting_offers }: ExicitingOffersProps) => {
  return (
    <div className='excitingoffer-container'>
      <div className="offer-title">
        <h2 className="offer-heading">Striking Hot Deals</h2>
        {/* <p className="subheading">iPhone 15, iPhone 15 Pro, iPhone 14, iPhone 14 Pro, iPhone 13, iPhone 14 Pro Max</p> */}
      </div>
      {
        exciting_offers.results !== undefined &&
        (
          <OfferSlider2 exciting_offers={exciting_offers.results} />
        )
      }
    </div>
  )
}

