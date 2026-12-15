import "./PhonesModelLoader.scss";

const PhonesModelLoader = () => {
  return (
    <div className="sell-phone-model-skeleton">

      {/* Top Section */}
      <div className="page-top">

        <div className="left-content">
          <div className="skeleton title"></div>

          <div className="breadcrumb">
            <div className="skeleton crumb small"></div>
            <div className="skeleton dot"></div>

            <div className="skeleton crumb medium"></div>
            <div className="skeleton dot"></div>

            <div className="skeleton crumb small"></div>
          </div>

          <div className="skeleton sub-title"></div>
        </div>

        <div className="search-wrapper">
          <div className="skeleton search-bar"></div>
          <div className="skeleton search-btn"></div>
        </div>

      </div>

      {/* Content */}
      <div className="page-content">

        {/* Sidebar */}
        <div className="sidebar">

          <div className="filter-box">

            <div className="filter-header">
              <div className="skeleton filter-title"></div>
              <div className="skeleton arrow"></div>
            </div>

            {[...Array(5)].map((_, i) => (
              <div className="filter-item" key={i}>
                <div className="skeleton circle"></div>
                <div className="skeleton filter-line"></div>
              </div>
            ))}
          </div>

          <div className="support-box">
            <div className="skeleton support-title"></div>

            <div className="support-lines">
              <div className="skeleton line"></div>
              <div className="skeleton line short"></div>
            </div>

            <div className="skeleton support-btn"></div>
          </div>

        </div>

        {/* Product Grid */}
        <div className="product-grid">

          {[...Array(8)].map((_, i) => (
            <div className="product-card" key={i}>

              <div className="skeleton product-image"></div>

              <div className="product-info">
                <div className="skeleton product-title"></div>

                <div className="skeleton product-btn"></div>
              </div>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
};

export default PhonesModelLoader;