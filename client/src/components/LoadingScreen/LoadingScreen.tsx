import React from 'react';
import { AutoRemedMark } from '../SyntraHero/SyntraHero';
import './LoadingScreen.css';

const LoadingScreen: React.FC = () => (
  <div className="loading-screen" aria-live="polite" aria-busy="true">
    <div className="flex flex-col items-center">
      <div className="loading-screen__logo-container">
        <div className="loading-screen__logo-bg" />
        <AutoRemedMark className="loading-screen__logo" />
      </div>
      <div className="loading-screen__bar">
        <div className="loading-screen__progress" />
      </div>
      <p className="loading-text">INITIALIZING_SYSTEM_CORE</p>
    </div>
  </div>
);

export default LoadingScreen;
