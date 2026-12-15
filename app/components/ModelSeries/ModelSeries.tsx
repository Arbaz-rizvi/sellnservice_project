'use client';

import React, { useState } from 'react';
import './modelseries.scss';
import { brandSeriesList } from '@/app/states/productState';

// interface Series {
//   id: number;
//   name: string;
//   slug: string;
// }

interface SeriesSidebarFilterProps {
  series: brandSeriesList | null;
  selectedSeries: string | null;
  onSeriesChange: (slug: string) => void;
}

export const ModelSeries = ({ series, selectedSeries, onSeriesChange }: SeriesSidebarFilterProps) => {

  const [showAll, setShowAll] = useState(false);

  if (!series || series?.series_brand?.length <= 1) return null;

  const displaySeries = showAll ? series?.series_brand?.slice(1) :  series?.series_brand?.slice(1, 7);
  const hasMore = series?.series_brand?.length > 7;

  const handleClick = (slug: string) => {
    if (selectedSeries === slug) {
      onSeriesChange('all');
    } else {
      onSeriesChange(slug);
    }
  };

  return (
    <>
      <div className='series-container-wrapper'>
        <p>Model Series</p>

        <div className="series-container">

          {displaySeries && displaySeries.length > 0 &&
          
          displaySeries.map((item) => (
            <div
              key={item.id}
              className={`series ${selectedSeries === item.slug ? 'active' : ''}`}
              onClick={() => handleClick(item.slug)}
            >
              <h6 className="series-title">{item.name}</h6>
            </div>
          ))}

          {hasMore && (
            <div
              className="series view-more"
              onClick={() => setShowAll(!showAll)}
            >
              <h6 className="series-title">
                {showAll ? 'Less' : 'More'}
              </h6>
            </div>
          )}

        </div>
      </div>
    </>
  );
};