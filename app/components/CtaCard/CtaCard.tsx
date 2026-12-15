'use client'

import React from 'react'
import "./ctacard.scss"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import { useScrollAnimation } from '@/app/CustomHooks/useScrollAnimation';

export const CtaCard = () => {
  const { ref: containerRef } = useScrollAnimation<HTMLDivElement>({ threshold: 0.1 });
    const { isVisible: isVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.1 });

  return (
    <div ref={containerRef} className={`cta-cards-container ${isVisible ? 'animate-in' : ''}`}>
      <Link href="/sell-phones" className="cta-card sell-card">
        <div className="card-shine"></div>
        <div className="cta-content">
          <h4>Sell Phone</h4>
          <p>Sell your old phone online at the best value, hassle-free, from your home or workplace in 24 hours.</p>
          <button className="cta-button sell-button">
            Sell Now
            <FontAwesomeIcon icon={faArrowRight} className="btn-icon" />
          </button>
        </div>
        <div className="cta-image">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/e.jpeg" alt="Sell Phone" />
        </div>
      </Link>

      <Link href="/repair-phones" className="cta-card repair-card">
        <div className="card-shine"></div>
        <div className="cta-content">
          <h4>Repair Phone</h4>
          <p>Reliable, quick repair services for your devices at your doorstep by expert technicians.</p>
          <button className="cta-button repair-button">
            Repair Now
            <FontAwesomeIcon icon={faArrowRight} className="btn-icon" />
          </button>
        </div>
        <div className="cta-image">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400&h=300&fit=crop" alt="Repair Phone" />
        </div>
      </Link>
    </div>
  )
}
