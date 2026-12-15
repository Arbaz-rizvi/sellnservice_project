import "./about2.scss";
import Image from "next/image";

export const About2 = () => {
  return (
    <section className="about-page">
      <div className="about-page__header">
        <span>ABOUT US</span>
        <h1>Discover Who We Are</h1>
        <p>
          Learn more about our journey, vision, and commitment to providing the
          best experience.
        </p>
      </div>

      <div className="timeline">
        {/* Section 1 */}
        <div className="timeline__item">
          <div className="timeline__line">
            <span>01</span>
          </div>

          <div className="timeline__content">
            <div className="timeline__text">
              <h2>About Us</h2>

              <p>
                Welcome to SellNService—where technology meets simplicity and
                speed. We make selling or repairing your old electronics easy,
                secure, and hassle-free. Whether upgrading your device or needing
                a quick fix, our streamlined process ensures you get fast,
                reliable service with maximum value. At SellNService, we
                prioritise your convenience by offering transparent pricing,
                expert repairs, and prompt customer support. Say goodbye to the
                stress of dealing with outdated tech—and hello to a smarter, more
                rewarding experience. Trust us to turn your used devices into cash
                or restore them like new, all with just a few easy steps.
              </p>
            </div>

            <div className="timeline__image">
              <Image
                src="/images/about.png"
                alt="About"
                fill
                priority
              />
            </div>
          </div>
        </div>

        {/* Section 2 */}
        <div className="timeline__item reverse">
          <div className="timeline__line">
            <span>02</span>
          </div>

          <div className="timeline__content">
            <div className="timeline__image">
              <Image
                src="/images/our-vidion.png"
                alt="Vision"
                fill
              />
            </div>

            <div className="timeline__text">
              <h2>Our Vision</h2>

              <p>
                At SellNService, our vision is to revolutionise the way people
                trade and repair electronics. We envision a future where selling
                and servicing your old devices is as simple as a few clicks. By
                leveraging cutting-edge AI technology and an efficient doorstep
                pickup system, we’re creating a seamless, transparent, and
                user-friendly experience. Our goal is to eliminate the
                complexities of electronic trade-ins and repairs, making the
                process accessible, rewarding, and eco-conscious. As we move
                forward, we’re committed to empowering users with innovative tools
                and trusted service, paving the way for a smarter and more
                sustainable tech lifecycle.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3 */}
        <div className="timeline__item">
          <div className="timeline__line">
            <span>03</span>
          </div>

          <div className="timeline__content">
            <div className="timeline__text">
              <h2>Our Mission</h2>

              <p>
                SellNService is passionate about giving technology a second life
                while delivering unmatched value to customers and businesses.
                Focusing on sustainability, transparency, and efficiency, the
                company is driven by a mission to make device trade-ins and
                buybacks smooth, secure, and rewarding. We take pride in combining
                innovative solutions with exceptional customer service, helping
                people confidently upgrade while reducing electronic waste. Our
                dedicated team is committed to building trust through clear
                communication, fast turnarounds, and a streamlined experience from
                start to finish.
              </p>
            </div>

            <div className="timeline__image">
              <Image
                src="/images/our-mission.png"
                alt="Mission"
                fill
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};