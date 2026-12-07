
import React from 'react';
import { FaSpinner } from 'react-icons/fa';
import './Loading.css';

const Loading = ({
  message = 'Please wait...',
  fullScreen = false,
  size = 'medium',
}) => {
  return (
    <div
      className={`loading-container ${
        fullScreen ? 'loading-fullscreen' : ''
      }`}
    >
      <div className="loading-content">
        <FaSpinner
          className={`loading-spinner loading-${size}`}
        />

        <p>{message}</p>
      </div>
    </div>
  );
};

export default Loading;
