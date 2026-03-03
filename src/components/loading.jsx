import React from 'react';

const sizeClasses = {
  sm: 'w-6 h-6 border-2 border-gray-200 border-t-2 border-t-blue-500',
  md: 'w-10 h-10 border-4 border-gray-200 border-t-4 border-t-blue-500',
  lg: 'w-16 h-16 border-4 border-gray-200 border-t-4 border-t-blue-500',
};

function Loading({ size = 'md', message }) {
  return (
    <div className="text-center p-8">
      <div className={`spinner rounded-full mx-auto ${sizeClasses[size]}`}></div>
      {message && <p className="mt-4 text-gray-600 font-medium">{message}</p>}
    </div>
  );
}
export default Loading;