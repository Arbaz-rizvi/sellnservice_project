import React from 'react'
import "./contactus.scss"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight, faClock, faEnvelope, faHeadset, faMessage, faPhone } from '@fortawesome/free-solid-svg-icons'
export const ContactUs = () => {
    return (

        <div className="full-page-container">
            <div className="contact-use-container">
                <div className="inner-contact-use-container">
                    <div className="architecting-seamless-container">
                        <h3>Smart Solutions for <br />
                            <span>Seamless Device Selling.</span></h3>
                        {/* <h4>Gadget Care.</h4> */}

                        <p>Sell your old device at the best price and get professional repairs done by skilled technicians — all at affordable rates.</p>

                        <div className="button-container">
                            <button>  <FontAwesomeIcon icon={faHeadset} className="icon" />
                                24x7 Expert Support</button>
                            <button>  <FontAwesomeIcon icon={faClock} className="icon" />
                                2 Hour Pickup Time</button>
                        </div>
                    </div>
                    <div className="contact-us-info-container">
                        {/* <div className="get-in-touch-container">
                            <h3>Get in Touch</h3>
                            <span>Choose the channel that suits your schedule.</span>
                            <div className="get-in-touch-card">
                                <div className="icon-container">
                                    <FontAwesomeIcon icon={faMessage} className="icon" />
                                </div>
                                <div className="get-in-touch-card-text">
                                    <h3>Live Chat</h3>
                                    <p>Chat with an expert 24x7</p>
                                   <a
                                    href="https://wa.me/919810314839
"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    >
                                    <span>Start Conversation</span>
                                    </a>
                                </div>
                            </div>


                            <div className="get-in-touch-card">
                                <div className="icon-container">
                                    <FontAwesomeIcon icon={faPhone} className="icon" style={{ backgroundColor: "var(--sec-color)" }} />
                                </div>
                                <div className="get-in-touch-card-text">
                                    <h3>Professional Hotline</h3>
                                    <p>Call our expert 24x7</p>
                                 <a href="tel:+919810314831">
                                    <span>Start Conversation</span>
                                    </a>
                                </div>
                            </div>


                            <div className="get-in-touch-card">
                                <div className="icon-container">
                                    <FontAwesomeIcon icon={faEnvelope} className="icon" style={{ backgroundColor: "#673A00" }} />
                                </div>
                                <div className="get-in-touch-card-text">
                                    <h3>Email Inquairy</h3>
                                    <a href="mailto:support@sellnservice.com">
                                        <span>Mail Us</span>
                                    </a>
                                </div>
                            </div>
                        </div> */}


<div className="get-in-touch-container">

  <div className="get-in-touch-header">
    <h3>Get in Touch</h3>
    <span>Choose the channel that suits your schedule.</span>
  </div>

  {/* Live Chat */}
  <a
    href="https://wa.me/919810314839"
    target="_blank"
    rel="noopener noreferrer"
    className="get-in-touch-card"
  >
    <div className="icon-container">
      <FontAwesomeIcon icon={faMessage} />
    </div>

    <div className="get-in-touch-card-text">
      <h3>Live Chat</h3>
      <p>Chat with an expert 24x7</p>
    </div>

    <FontAwesomeIcon icon={faArrowRight} className="arrow-icon" />
  </a>

  {/* Professional Hotline */}
  <a
    href="tel:+919810314831"
    className="get-in-touch-card"
  >
    <div className="icon-container">
      <FontAwesomeIcon icon={faPhone} />
    </div>

    <div className="get-in-touch-card-text">
      <h3>Professional Hotline</h3>
      <p>Call our expert 24x7</p>
    </div>

    <FontAwesomeIcon icon={faArrowRight} className="arrow-icon" />
  </a>

  {/* Email Inquiry */}
  <a
    href="mailto:support@sellnservice.com"
    className="get-in-touch-card"
  >
    <div className="icon-container">
      <FontAwesomeIcon icon={faEnvelope} />
    </div>

    <div className="get-in-touch-card-text">
      <h3>Email Inquiry</h3>
      <p>Mail Us</p>
    </div>

    <FontAwesomeIcon icon={faArrowRight} className="arrow-icon" />
  </a>

</div>


                        <div className="contact-user-form">
                            <form>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>FULL NAME</label>
                                        <input type="text" placeholder="Enter Your Name" />
                                    </div>

                                    <div className="form-group">
                                        <label>EMAIL ADDRESS</label>
                                        <input type="email" placeholder="Enter Your Email" />
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label>INQUIRY SUBJECT</label>
                                    <select>
                                        <option>Selling a Gadget</option>
                                        <option>Buying a Gadget</option>
                                        <option>Support</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label>MESSAGE</label>
                                    <textarea placeholder="How can our experts assist you today?"></textarea>
                                </div>

                                <button type="submit" className="submit-btn">
                                    Send Secure Message
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* <div className="our-presence-container">
                        <div className="presence-header">
                            <div className="left">
                                <p className="tag">OUR PRESENCE</p>
                                <h2>Visit Our Service Hub</h2>
                            </div>
                            <div className="right">
                                <p>
                                    Experience premium service in person at our architecturally designed
                                    flagship locations across the country.
                                </p>
                            </div>
                        </div>

                        <div className="presence-cards">

                            <div className="card">
                                <Image
                                    src="/images/contact-us.jpeg"
                                    alt=""
                                    fill
                                    priority
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                                    className="service-image"
                                />
                                <div className="overlay"></div>
                                <div className="content">
                                    <h3>SellNService </h3>
                                    <p>115, 1st Floor DLF Prime Tower<br />Okhla Phase 1 New Delhi - 110020</p>
                                    <div className="bottom">
                                        <Link
                                            href="https://www.google.com/maps/place/SellNService/@28.519291,77.283346,16z/data=!4m6!3m5!1s0x390ce1d698e0a03d:0xa6e7c6a17b819ffd!8m2!3d28.5192909!4d77.2833458!16s%2Fg%2F11x_4jl652?hl=en&entry=ttu&g_ep=EgoyMDI2MDUxMi4wIKXMDSoASAFQAw%3D%3D"
                                            target="_blank"
                                        >
                                            <button>Get Directions</button>
                                        </Link>
                                        <span className="status open">● Open Now</span>
                                    </div>
                                </div>
                            </div>

                            <div className="card">
                                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.6794384249038!2d77.27847488506917!3d28.519290813140024!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce1d698e0a03d%3A0xa6e7c6a17b819ffd!2sSellNService!5e0!3m2!1sen!2sin!4v1778474641645!5m2!1sen!2sin" width="600" height="450" loading="lazy"></iframe>
                            </div>
                        </div>
                    </div> */}
                </div>
            </div>
        </div>
    )
}