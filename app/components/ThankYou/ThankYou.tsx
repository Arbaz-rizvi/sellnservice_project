"use client"

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import './thankyou.scss'
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { useRouter } from 'next/navigation';

export const ThankYou = () => {

  const router = useRouter();

  return (
    <div className="thankyou-container">
      <div className="inner-thankyou-container">
        <div className="thankyou-header">
          <div className="thankyou-content">
            <div className="success-icon">
              <FontAwesomeIcon icon={faCheck} className="icon" />
            </div>
            <h1>Pickup Scheduled!</h1>
            <p>Hold tight! We’re working tirelessly to bring you a seamless experience.</p>
          </div>
        </div>

        <div className="thankyou-body">
          <div className="what-happens-next-card">
            <h2 className="title">The Journey Ahead</h2>
            <div className="steps">
              <div className="step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h4>Preparing for Pickup</h4>
                  <p>
                    Our technicians will visit the pickup address at your arranged time slot.
                  </p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h4>Expert Valuation</h4>
                  <p>
                    Value is revised upon physical examination of your device, if necessary.
                  </p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h4>Instant Payment</h4>
                  <p>
                    Enjoy payment directly in your bank account once authorisation is successful.
                  </p>
                </div>
              </div>
            </div>
            <div className="actions">
              <button onClick={() => router.push("/profile")} className="primary-btn">Track Your Order</button>
              <button onClick={() => router.push("/")} className="secondary-btn">Return to Home</button>
            </div>
          </div>
        </div>
      </div>
    </div>

  );
}