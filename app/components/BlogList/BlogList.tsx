import React from "react";
import "./bloglist.scss";
import Image from "next/image";
import { BLog } from "@/app/states/blogState";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock } from "@fortawesome/free-solid-svg-icons";
interface BlogListProps {
  blogs: BLog[];
}

export const BlogList = ({ blogs }: BlogListProps) => {
  const formatDate = (dateString: string) => {
    if (!dateString) return "";

    // Split by '/' because the date comes as "DD/MM/YYYY"
    const [day, month, year] = dateString.split("/");

    // Create a proper Date object (MM/DD/YYYY format)
    const date = new Date(`${month}/${day}/${year}`);

    // Format to "Mon DD, YYYY" → example: "Jul 17, 2025"
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "2-digit",
    });
  };

  const latestBlog = [...blogs].sort((a, b) => {
    const parseDate = (dateStr: string) => {
      const [day, month, year] = dateStr.split("/");
      return new Date(`${year}-${month}-${day}`);
    };

    const dateA = parseDate(a.created).getTime();
    const dateB = parseDate(b.created).getTime();

    return dateB - dateA; // ✅ now both are numbers
  })[0];

  return (
    <div className="full-page-container">
      <div className="blog-list-container">
        {blogs && blogs.length > 0 && (
          <div className="inner-blog-list-container">
            <div className="blog-header-container">
              {/* <h3>SELLNSERVICE</h3> */}
              <h1>Blogs</h1>
              <p>Expert insights on gadgets longevity, market valuations, and the future of circular technology. </p>
            </div>
            <div className="recent-blog-update-container">
              <div className="recent-blog-image-container">
                <Image
                  src={latestBlog.image}
                  alt="No Image"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                />
              </div>
              <div className="recent-blog-details-container">
                <div className="update-trend-container">
                  <p>Market Trends</p>
                  <h2>|</h2>
                  <span>
                    <FontAwesomeIcon icon={faClock} className="icon-design" />

                    3 min read</span>
                </div>
                <h1>{latestBlog.title}</h1>
                <h4>Click to read more about this topic and discover expert insights</h4>
                <Link
                  href={latestBlog.slug ? `blog-details/${latestBlog.slug}` : "#"}>
                  <h5>Read More ➞</h5>
                </Link>
              </div>
            </div>
            <p style={{ fontWeight: "600", fontSize: "20px" }}>Latest Perspectives</p>
            <div className="blog-slide-container">
              <div className="inner-blog-slide-container">
                {blogs && blogs.length > 0 ? (
                  blogs.map((blog: BLog) => (
                    // <div className="blogs-container" key={blog.id}>
                    //   <div className="blogs-image-container">
                    //     <Image
                    //       src={blog.image}
                    //       alt="No Image"
                    //       fill
                    //       priority
                    //       sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                    //     />
                    //   </div>
                    //   <div className="read-more-container">

                    //     <p>{formatDate(blog.created)}</p>
                    //     <span>
                    //       <p>S</p>
                    //       Surura</span>
                    //   </div>

                    //   <div className="blogs-title-container">
                    //     <Link
                    //       href={`blog-details/${blog.slug}`}>
                    //       <div className="inner-blogs-title-container">
                    //         <span>{blog.title}</span>
                    //       </div>
                    //     </Link>
                    //   </div>
                    //   {/* <div className="read-more-container">
                    //     <Link
                    //       href={`blog-details/${blog.slug}`}
                    //       className="inner-read-more-container"
                    //     >
                    //       <button>➤ Read More</button>
                    //       <p>{formatDate(blog.created)}</p>
                    //     </Link>
                    //   </div> */}
                    // </div>

                    <Link
                    key={blog.id}
                      href={`blog-details/${blog.slug}`}
                      className="blog-link"
                    >
                      <div className="blogs-container">
                        <div className="blogs-image-container">
                          <Image
                            src={blog.image}
                            alt="No Image"
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 60vw"
                          />
                        </div>

                        <div className="read-more-container">
                          <p>{formatDate(blog.created)}</p>
                          <span>
                            <p>S</p>
                            Surura
                          </span>
                        </div>

                        <div className="blogs-title-container">
                          <div className="inner-blogs-title-container">
                            <span>{blog.title}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))
                ) : (
                  <p>No blogs found.</p>
                )}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};