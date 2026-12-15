"use client"
import "./blogdetails.scss";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTelegram, faWatchmanMonitoring, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { BlogDetailState, BlogsState } from "@/app/states/blogState";
import { sanitizeHTML } from "@/app/utils/sanitize";
import { faArrowRight, faClock, faCommentSms, faEnvelope, faLaptop, faMobileAlt, faTabletAlt } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
interface BlogDetailsProps {
  blog: BlogDetailState,
  blogList: BlogsState
}

const quickServices = [
  { icon: faMobileAlt, title: "Sell Phone", desc: "Get instant quote", link: "/sell-phones" },
  { icon: faLaptop, title: "Sell Laptop", desc: "Best value guaranteed", link: "/sell-laptops" },
  { icon: faTabletAlt, title: "Sell Tablet", desc: "Quick evaluation", link: "/sell-tablets" },
  { icon: faWatchmanMonitoring, title: "Sell Watch", desc: "Premium rates", link: "/sell-watches" },
];

export const BlogDetails = ({ blog }: BlogDetailsProps) => {
  // };

  const sanitizedDescription = blog?.blog?.description
    ? sanitizeHTML(blog.blog.description)
    : '';

 const getShareUrl = () => {
  if (typeof window === "undefined") return "";
  return window.location.href;
};

console.log("URL:", getShareUrl());

 const shareText = `${blog?.blog?.title} ${getShareUrl()}`;

console.log(
  `https://wa.me/?text=${encodeURIComponent(shareText)}`
);

  return (
    <div className="blog-details-container">
      <div className="inner-blog-details-container">
        <div className="blog-body-container">
          <div className="blog-title-container">
            {/* <div className="blog-header">
              <p>GADGET CARE</p>
              <span>                 <FontAwesomeIcon icon={faClock} className="icon-design" />
                {blog?.blog?.created}</span>
            </div> */}
            <h1>{blog?.blog?.title} </h1>
            <div className="blog-footer">
              <div className="contant-writer-container">
                <div className="writer-image-continer">
                  <Image
                    src="/images/surura.jpeg"
                    alt=""
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                  />
                </div>
                <div className="writer-name-container">
                  <h3>Surura Umar</h3>
                  <p>Content Writer</p>
                </div>
              </div>
              <div className="read-time-container">
                <div className="inner-read-time-container">
                  <span>  <FontAwesomeIcon icon={faClock} className="icon-design" />{blog?.blog?.created}</span>
                </div>
              </div>
            </div>
          </div>
          <div className="blog-image-container">
            <Image
              src={blog?.blog?.image || "/fallback.jpg"}
              alt=""
              fill
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
            />
          </div>

        </div>
        <div className="blog-artical-container">

          <div className="articals-container">
            <p className="audio-title">Listen to this blog</p>
            <audio controls preload="metadata">
              <source src={blog?.blog?.audio} type="audio/mpeg" />
              Your browser does not support the audio element.
            </audio>
            <div
              dangerouslySetInnerHTML={{ __html: sanitizedDescription }}
            />
          </div>
          <div className="blogs-nav-container">
            <div className="tech-insights">
              <h3>TECH INSIGHTS</h3>
              <p>Stay ahead with our curated insights on market trends, repair tips, and sustainable tech practices.</p>
              <input type="text" placeholder="your email address" />
              <button>Subscribe Now</button>
            </div>
            <div className="ouick-service-container">
              <h3>Quick Services</h3>
              {quickServices.map((service, index) => (
                <Link href={service.link} key={index} className="quick-service-container">

                  <div className="icon-container">
                    <FontAwesomeIcon icon={service.icon} className="icon-design" />
                  </div>

                  <div className="text-container">
                    <span>{service.title}</span>
                    <p>{service.desc}</p>
                  </div>

                  <div className="arow-container">
                    <FontAwesomeIcon icon={faArrowRight} className="icon-design" />
                  </div>

                </Link>
              ))}
            </div>
            <div className="share-artical-container">
              <h3>SHARE ARTICLE</h3>

              <div className="share-container">

                <a
                  href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FontAwesomeIcon
                    icon={faWhatsapp}
                    className="icon-design"
                    style={{ backgroundColor: "#25D366" }}
                  />
                </a>

                <a
                  href={`https://t.me/share/url?url=${encodeURIComponent(
                    getShareUrl()
                  )}&text=${encodeURIComponent(blog?.blog?.title || "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FontAwesomeIcon
                    icon={faTelegram}
                    className="icon-design"
                    style={{ backgroundColor: "#0088CC" }}
                  />
                </a>

                <a
                  href={`sms:?body=${encodeURIComponent(
                    `${blog?.blog?.title}\n\n${getShareUrl()}`
                  )}`}
                >
                  <FontAwesomeIcon
                    icon={faCommentSms}
                    className="icon-design"
                    style={{ backgroundColor: "#34C759" }}
                  />
                </a>

                <a
                  href={`mailto:?subject=${encodeURIComponent(
                    blog?.blog?.title || ""
                  )}&body=${encodeURIComponent(
                    `${blog?.blog?.title}\n\n${getShareUrl()}`
                  )}`}
                >
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className="icon-design"
                    style={{ backgroundColor: "#EA4335" }}
                  />
                </a>

              </div>
            </div>

          </div>
        </div>
      </div>
    </div>

  );
};