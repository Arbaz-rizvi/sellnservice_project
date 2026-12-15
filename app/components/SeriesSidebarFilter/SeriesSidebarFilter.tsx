'use client';

import React, { useState } from 'react';
import './seriessidebarfilter.scss';
import { brandSeriesList } from '@/app/states/productState';
// import { getBrandCategoryAction } from '@/app/api/brands/brands';

// interface Series {
//   id: number;
//   name: string;
//   slug: string;
// }

interface SeriesSidebarFilterProps {
  series: brandSeriesList | null;
  selectedSeries: string | null;
  onSeriesChange: (slug: string) => Promise<void> | void;
}

export const SeriesSidebarFilter = ({ series, selectedSeries, onSeriesChange }: SeriesSidebarFilterProps) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [showAll, setShowAll] = useState(false);

  if (series && series?.series_brand?.length <= 1) {
    return null;
  }

  const displaySeries = showAll ? series && series?.series_brand.slice(0) : series?.series_brand?.slice(0, 5);
  const hasMore = (series?.series_brand?.length ?? 0) > 5;

  // const handleCheckboxChange = async (slug: string) => {
  //    const productData: brandCategoryList = await getBrandCategoryAction(slug);
  //       setProductCategory(productData);
  //       setShowAll(false); // Collapse the list after selection
  //   if (selectedSeries === slug) {
  //     onSeriesChange('all');
  //   } else {
  //     onSeriesChange(slug);
  //   }
  // };


  // const clearAll = () => {
  //   onSeriesChange('all');
  // };

  return (
    <div className="series-sidebar-filter flipkart-style">
      <div className="filter-section">
        <div
          className="section-header"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <span className="section-title">Model Series</span>
          {/* {selectedSeries !== 'all' && (
            <button className="clear-link" onClick={(e) => { e.stopPropagation(); clearAll(); }}>
              Clear
            </button>
          )} */}
          <span className={`arrow-icon ${isExpanded ? 'up' : 'down'}`}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </div>

        {isExpanded && (
          <div className="filter-options">
            {displaySeries?.map((s) => (
              <label key={s.id} className="filter-option">
                <input
                  type="radio"
                  name="series"
                  checked={selectedSeries === s.slug}
                  onChange={() => {
                    console.log("clicked",selectedSeries, s.slug);
                    onSeriesChange(s.slug);
                  }}
                  className="radio-input"
                />
                <span className="radio">
                  <span className="radio-dot"></span>
                </span>

                <span className="option-label">{s.name}</span>
              </label>
            ))}

            {hasMore && (
              <button
                className="view-more-btn"
                onClick={() => setShowAll(!showAll)}
              >
                {showAll ? 'View Less' : `View All ${series?.series_brand.length } Series`}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
