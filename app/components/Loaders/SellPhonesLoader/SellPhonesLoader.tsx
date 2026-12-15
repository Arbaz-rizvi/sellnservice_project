// SellPhoneSkeleton.jsx

import "./sellphonesloader.scss";

const SellPhonesLoader = () => {
  return (
    <div className="sell-phone-skeleton">

      {/* Top Section */}
      <div className="sell-phone-top">
        <div className="skeleton title"></div>

        <div className="breadcrumb">
          <div className="skeleton crumb small"></div>
          <div className="skeleton dot"></div>
          <div className="skeleton crumb large"></div>
        </div>
      </div>

      {/* Center Heading */}
      <div className="sell-phone-heading">
        <div className="skeleton headings"></div>
        <div className="skeleton sub-heading"></div>
      </div>

      {/* Brand Grid */}
      <div className="brand-grid">
        {[...Array(14)].map((_, index) => (
          <div className="brand-card" key={index}>
            <div className="skeleton brand-logo"></div>
            <div className="skeleton brand-name"></div>
          </div>
        ))}
      </div>

      {/* Bottom Content */}
      <div className="bottom-content">
        <div className="skeleton content-title"></div>

        <div className="content-lines">
          <div className="skeleton line full"></div>
          <div className="skeleton line large"></div>
          <div className="skeleton line medium"></div>
        </div>
      </div>

    </div>
  );
};

export default SellPhonesLoader;