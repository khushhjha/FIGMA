import React from 'react';
import ProfileWidget from './components/ProfileWidget';
import GalleryWidget from './components/GalleryWidget';
import './App.css';

function App() {
  return (
    <div className="app">
      <div className="left-section"></div>
      <div className="right-section">
        <ProfileWidget />
        <GalleryWidget />
      </div>
    </div>
  );
}

export default App;