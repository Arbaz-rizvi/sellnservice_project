'use client';

import React from 'react';
import './devicecardskleton.scss';

interface DeviceCardSkeletonProps {
  count?: number;
}

export const DeviceCardSkeleton = ({ count = 1 }: DeviceCardSkeletonProps) => {
  return (
    <>
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="device-card-skeleton">
          <div className="skeleton-image-container">
            <div className="skeleton-image shimmer" />
          </div>
          <div className="skeleton-content">
            <div className="skeleton-title shimmer" />
            <div className="skeleton-price shimmer" />
            <div className="skeleton-button shimmer" />
          </div>
        </div>
      ))}
    </>
  );
};
