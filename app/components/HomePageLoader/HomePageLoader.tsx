import "./homepageloader.scss"


const HomePageLoader = () => {
  return (
    <div className="home-loader">

      {/* Hero Section */}
      <div className="loader-hero">

        {/* Left Content */}
        <div className="hero-left">
          <div className="skeleton heading large"></div>
          <div className="skeleton heading medium"></div>
          <div className="skeleton heading small"></div>

          <div className="skeleton paragraph"></div>
          <div className="skeleton paragraph short"></div>

          <div className="search-wrapper">
            <div className="skeleton input"></div>
            <div className="skeleton button"></div>
          </div>

          <div className="brands">
            {[...Array(4)].map((_, i) => (
              <div className="skeleton brand-box" key={i}></div>
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="hero-right">
          <div className="skeleton hero-image"></div>
        </div>
      </div>

      {/* Explore Section */}
      <div className="bottom-section">

        <div className="skeleton section-title"></div>

        <div className="category-grid">
          {[...Array(5)].map((_, i) => (
            <div className="category-card" key={i}>
              <div className="skeleton category-image"></div>
              <div className="skeleton category-text"></div>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
};

export default HomePageLoader;