"use client"

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import './thankyourepair.scss'
import { faCheck } from '@fortawesome/free-solid-svg-icons';
import { useRouter } from 'next/navigation';

export const ThankYouRepair = () => {

  const router = useRouter();

  return (
    <div className="thankyou-container">
      <div className="inner-thankyou-container">
        <div className="thankyou-header">
          <div className="thankyou-content">
            <div className="success-icon">
              <FontAwesomeIcon icon={faCheck} className="icon" />
            </div>
            <h1>Order Placed Successfully!</h1>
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
                  <h4>Technician Visit</h4>
                  <p>
                    Our technician will arrive at your scheduled time to inspect your device.
                  </p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h4>Device Assessment</h4>
                  <p>
                   The issue will be diagnosed, and the most suitable repair solution will be determined.
                  </p>
                </div>
              </div>
              <div className="step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h4>Repair & Payment</h4>
                  <p>
                    Minor issues are repaired at your doorstep. If extensive repairs are needed, we&apos;ll take your device to our service center, repair it, return it safely, and you&apos;ll pay after the repair is completed.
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