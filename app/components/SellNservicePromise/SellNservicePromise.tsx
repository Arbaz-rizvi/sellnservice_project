import React from 'react'
import "./sellnservicepromise.scss"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMobileScreen, faIndianRupeeSign, faMotorcycle } from '@fortawesome/free-solid-svg-icons'

const promises = [
  {
    icon: faMobileScreen,
    title: "Evaluate Quotes",
    description: "Select your device and describe its accurate condition. The advanced AI technology generates the perfect price customised for you.",
    color: "#0a3d3d"
  },
  {
    icon: faMotorcycle,
    title: "Schedule Pickup",
    description: "Schedule free doorstep pickup at your convenience slot from your home or workplace.",
    color: "#006E1C"
  },
  {
    icon: faIndianRupeeSign,
    title: "Instant Payment",
    description: "Enjoy quick and secure payment after device inspection.",
    color: "#472700"
  }
];

export const SellNservicePromise = () => {
  // const { ref: containerRef } = useScrollAnimation<HTMLDivElement>({ threshold: 0.1 });
  //     const { isVisible: isVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.1 });

  return (
    <div className="sns-promise-container ">
      <div className="promise-content">
        <h2>How SellNService Works</h2>
        <div className="promise-card-container">
          {promises.map((promise) => (
            <div 
              key={promise.title} 
              className="promise-card"
            >
              <div className="card-glow"></div>
              <div className="icon-circle" style={{ backgroundColor: promise.color }}>
                <FontAwesomeIcon icon={promise.icon} className="icon-design" />
              </div>
              <h3>{promise.title}</h3>
              <p>{promise.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
