
import React from 'react';

interface TrashIconProps {
  className?: string;
}

const TrashIcon: React.FC<TrashIconProps> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    fill="currentColor"
    className={className || "w-5 h-5"}
  >
    <path
      fillRule="evenodd"
      d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.796.073-1.557.178-2.295.313A2 2 0 001.989 6.32l.16.957.03.177.007.042a9.946 9.946 0 00.514 2.439A12.003 12.003 0 006 14.793V16.5a1.5 1.5 0 001.5 1.5h5A1.5 1.5 0 0014 16.5v-1.707c1.91-.734 3.526-2.075 4.29-3.855a9.946 9.946 0 00.514-2.439l.007-.042.03-.177.16-.957a2 2 0 00-1.716-1.814c-.738-.135-1.499-.24-2.295-.313v-.443A2.75 2.75 0 0011.25 1h-2.5zM7.5 3.75a1.25 1.25 0 011.25-1.25h2.5a1.25 1.25 0 011.25 1.25v.102c-.981.089-1.989.206-3 .34V3.75zm7.25 5.5a.75.75 0 00-1.5 0v4.5a.75.75 0 001.5 0v-4.5zM9.25 9.25a.75.75 0 00-1.5 0v4.5a.75.75 0 001.5 0v-4.5z"
      clipRule="evenodd"
    />
  </svg>
);

export default TrashIcon;