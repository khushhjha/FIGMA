import React, { useState } from 'react';
import './ProfileWidget.css';

const ProfileWidget = () => {
  const [activeTab, setActiveTab] = useState('about');

  const tabs = [
    { id: 'about', label: 'About Me' },
    { id: 'experiences', label: 'Experiences' },
    { id: 'recommended', label: 'Recommended' }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'about':
        return (
          <div className="tab-content">
            <p>Hello! I'm a passionate software developer with 3+ years of experience in full-stack development. I specialize in React, Node.js, and modern web technologies.</p>
            <p>I love creating user-friendly applications and solving complex problems through clean, efficient code. When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or enjoying photography and travel.</p>
          </div>
        );
      case 'experiences':
        return (
          <div className="tab-content">
            <p><strong>Frontend Developer</strong> at TechCorp (2022-Present)<br/>Building responsive web applications using React, TypeScript, and modern CSS frameworks.</p>
            <p><strong>Junior Developer</strong> at StartupXYZ (2021-2022)<br/>Developed REST APIs and database solutions using Node.js and MongoDB.</p>
          </div>
        );
      case 'recommended':
        return (
          <div className="tab-content">
            <p>"Khushi is an exceptional developer with strong problem-solving skills. Her attention to detail and ability to deliver quality code on time makes her a valuable team member." - Sarah Chen, Tech Lead</p>
            <p>"Working with Khushi was a great experience. She brings creativity and technical expertise to every project." - Mike Johnson, Project Manager</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="profile-widget">
      <div className="tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {renderContent()}
    </div>
  );
};

export default ProfileWidget;