import React from 'react';
import { Home, Users, MessageSquare, Headphones, Settings, Bell } from 'lucide-react';
import './Sidebar.css';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home', icon: Home },
    { id: 'people', icon: Users },
    { id: 'voice', icon: Headphones },
    { id: 'chats', icon: MessageSquare },
    { id: 'activity', icon: Bell },
    { id: 'settings', icon: Settings },
  ];

  return (
    <div className="sidebar">
      {tabs.map(({ id, icon: Icon }) => (
        <button
          key={id}
          className={`sidebar-button ${activeTab === id ? 'active' : ''}`}
          onClick={() => onTabChange(id)}
          aria-label={id}
        >
          <Icon size={28} />
          {activeTab === id && <div className="indicator" />}
        </button>
      ))}
    </div>
  );
};

export default Sidebar;
