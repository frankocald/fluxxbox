import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Content from './Content';
import { FluxerService } from '../../services/fluxer';
import './QuickMenu.css';

const fluxer = new FluxerService('https://api.fluxer.app');

const QuickMenu: React.FC = () => {
  const [activeTab, setActiveTab] = useState('voice');
  const isVisible = true;

  return (
    <div className={`quick-menu ${isVisible ? '' : 'hidden'}`}>
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      <Content activeTab={activeTab} fluxer={fluxer} />
    </div>
  );
};

export default QuickMenu;
