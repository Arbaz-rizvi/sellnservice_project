// "use client"
// import "./newreportform.scss"


// export const NewReportForm = () => {
//   return (
//     <div className="report-form-comtainer">
//       <div className="inner-report-form-container">
//         <div className="feedback-container-header">
//           <div className="feedback-text-container">
//             <h3>Feedback Forum</h3>
//             <p> We&apos;re committed to offering you the best services throughout your<br/> device journey. Kindly provide your valuable feedback to help us<br/> 
//             improve our services. </p>
//           </div>
//           <div className="feedback-icon-container"></div>
//         </div>
//         <div className="feedback-body-container">
//           <div className="feedback-form-container">
//             <div className="form-card">
//               <h2>Share Your Experience</h2>
//               <div className="rating">
//                 <p>Rate Your Service</p>
//                 <div className="stars">
//                   ★ ★ ★ ★ ☆
//                 </div>
//               </div>

//               <div className="form-row">
//                 <div className="form-group">
//                   <label>Full Name</label>
//                   <input type="text" placeholder="Enter Your Name" />
//                 </div>

//                 <div className="form-group">
//                   <label>Email Address</label>
//                   <input type="email" placeholder="Enter Your Email" />
//                 </div>
//               </div>

//               <div className="form-group">
//                 <label>Type of Service</label>
//                 <select>
//                   <option>Device Buyback</option>
//                   <option>Repair</option>
//                   <option>Other</option>
//                 </select>
//               </div>

//               <div className="form-group">
//                 <label>Your Comments</label>
//                 <textarea placeholder="Tell us about your experience..."></textarea>
//               </div>

//               <button className="submit-btn">Submit Feedback</button>
//             </div>
//           </div>


//           <div className="feedback-nav-container">


//             <div className="why-share">
//               <h2>Why Share?</h2>

//               <div className="why-item">
//                 <span className="icon">✔</span>
//                 <p>Help us maintain the highest standards of professional tech care.</p>
//               </div>

//               <div className="why-item">
//                 <span className="icon">↗</span>
//                 <p>Your suggestions directly influence our feature roadmap.</p>
//               </div>

//               <div className="why-item">
//                 <span className="icon">🎁</span>
//                 <p>Honest feedback enters you into our monthly tech giveaway.</p>
//               </div>
//             </div>

//             <div className="customers">
//               <div className="customers-header">
//                 <h2>Happy Customers</h2>
//                 <span className="rating">★ 4.9/5</span>
//               </div>

//               <div className="customer-card">
//                 <div className="profile">
//                   <div className="avatar"></div>
//                   <div>
//                     <h4>Rahul Singh</h4>
//                     <div className="stars">★★★★★</div>
//                   </div>
//                 </div>
//                 <p>
//                   &quot;The buyback process for my old MacBook was seamless. Got a higher quote
//                   than anywhere else and the payment was instant!&quot;
//                 </p>
//               </div>

//               <div className="customer-card">
//                 <div className="profile">
//                   <div className="avatar"></div>
//                   <div>
//                     <h4>Supriya Rai</h4>
//                     <div className="stars">★★★★★</div>
//                   </div>
//                 </div>
//                 <p>
//                   &quot;Incredible repair service. They fixed my shattered screen in under an hour.
//                   ReGadget is officially my go-to tech concierge.&quot;
//                 </p>
//               </div>
//             </div>

//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };




"use client";

import { useState, type FormEvent } from "react";
import "./newreportform.scss";

export const NewReportForm = () => {
  const [rating, setRating] = useState(4);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Feedback submitted", { rating });
  };

  return (
    <main className="report-form-container">
      <div className="inner-report-form-container">

        {/* Page Heading */}
        <div className="feedback-container-header">
          <h1>
            Feedback <span>Form</span>
          </h1>
          <p>
            Share your valuable feedback and help us improve our services.
          </p>
        </div>

        {/* Main Content */}
        <div className="feedback-body-container">

          {/* Feedback Form */}
          <section className="feedback-form-container">
            <div className="form-card">
              <h2>Share Your Experience</h2>

              {/* Star Rating */}
              <div className="rating-section">
                <label>Rate Your Service</label>

                <div className="stars" role="group" aria-label="Rate your service">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      className={star <= rating ? "active" : ""}
                      onClick={() => setRating(star)}
                      aria-label={`${star} star${star > 1 ? "s" : ""}`}
                      aria-pressed={rating === star}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                {/* Name and Email */}
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="fullName">Full Name</label>
                    <input
                      id="fullName"
                      type="text"
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                {/* Service Type */}
                <div className="form-group">
                  <label htmlFor="service">Type of Service</label>
                  <select id="service" defaultValue="Device Buyback">
                    <option value="Device Buyback">Select a Service</option>
                    <option value="Device Buyback">Device Buyback</option>
                    <option value="Repair">Repair</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Comments */}
                <div className="form-group">
                  <label htmlFor="comments">Your Comments</label>
                  <textarea
                    id="comments"
                    placeholder="Tell us about your experience..."
                    rows={4}
                    required
                  />
                </div>

                <button type="submit" className="submit-btn">
                  Submit Feedback
                </button>
              </form>
            </div>
          </section>

          {/* Right Sidebar */}
          <aside className="feedback-nav-container">

            {/* Why Share Feedback */}
            <div className="why-share">
              <h2>Why Share Feedback?</h2>

              <div className="why-item">
                <span className="why-icon">✓</span>
                <p>Helps us maintain high service standards.</p>
              </div>

              <div className="why-item">
                <span className="why-icon">▥</span>
                <p>Your suggestions shape future improvements.</p>
              </div>

              <div className="why-item">
                <span className="why-icon gift-icon">♙</span>
                <p>Get a chance to win in our monthly giveaway.</p>
              </div>
            </div>

            {/* Happy Customers */}
            <div className="customers">
              <div className="customers-header">
                <h2>Happy Customers</h2>
                <span className="overall-rating">
                  <span>★</span> 5/5
                </span>
              </div>

              <div className="customer-card">
                <div className="profile">
                  <div className="avatar">S</div>

                  <div className="customer-info">
                    <h4>
                      Shiva Kumar</h4>
                    <div className="customer-stars">★★★★★</div>
                  </div>
                </div>

                <p>
                  I sold my Moto Edge 60 Fusion through SellnService, and I had a really great experience.
                  The agent who came for the phone pickup was very professional and supportive.
                  The entire process was smooth, quick, and hassle-free.
                  I received excellent support throughout the process.
                  Thank you, SellnService, for the amazing service! Highly recommended. 🙌📱
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default NewReportForm;
