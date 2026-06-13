import React from 'react';

export const SkeletonLine = ({ className = '' }) => (
  <div className={`skeleton h-3 rounded ${className}`} />
);

export const SkeletonCard = () => (
  <div className="card p-4 space-y-3">
    <div className="flex items-center justify-between">
      <SkeletonLine className="w-20" />
      <SkeletonLine className="w-6 h-6 rounded-full" />
    </div>
    <SkeletonLine className="w-3/4 h-4" />
    <SkeletonLine className="w-full" />
    <SkeletonLine className="w-1/2" />
    <div className="flex items-center justify-between pt-2">
      <SkeletonLine className="w-16" />
      <SkeletonLine className="w-10" />
    </div>
  </div>
);

export const SkeletonStatCard = () => (
  <div className="card p-5 space-y-3">
    <SkeletonLine className="w-24" />
    <SkeletonLine className="w-16 h-7" />
  </div>
);

export const SkeletonGrid = ({ count = 6, columns = 'sm:grid-cols-2 lg:grid-cols-3' }) => (
  <div className={`grid grid-cols-1 ${columns} gap-4`}>
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);
