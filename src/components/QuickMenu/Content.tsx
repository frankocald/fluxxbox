import React, { useState, useEffect } from 'react';
import { FluxerService } from '../../services/fluxer';
import type { FluxerServer, FluxerChannel } from '../../services/fluxer';
import { ChevronRight, Mic, Volume2 } from 'lucide-react';
import './Content.css';

interface ContentProps {
  activeTab: string;
  fluxer: FluxerService;
}

const Content: React.FC<ContentProps> = ({ activeTab, fluxer }) => {
  const [servers, setServers] = useState<FluxerServer[]>([]);
  const [selectedServer, setSelectedServer] = useState<FluxerServer | null>(null);
  const [channels, setChannels] = useState<FluxerChannel[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (activeTab === 'voice') {
      loadServers();
    }
  }, [activeTab]);

  const loadServers = async () => {
    setLoading(true);
    try {
      const data = await fluxer.fetchServers();
      setServers(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const selectServer = async (server: FluxerServer) => {
    setSelectedServer(server);
    setLoading(true);
    try {
      const data = await fluxer.fetchChannels(server.id);
      setChannels(data.filter((c: FluxerChannel) => c.type === 'voice'));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (activeTab !== 'voice') {
    return (
      <div className="content-placeholder">
        <h2>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h2>
        <p>This feature is coming soon to Fluxxbox.</p>
      </div>
    );
  }

  return (
    <div className="content">
      <div className="header">
        <h1>Parties & Chats</h1>
        {selectedServer && (
          <button className="back-button" onClick={() => setSelectedServer(null)}>
            &larr; {selectedServer.name}
          </button>
        )}
      </div>

      <div className="scroll-area">
        {loading ? (
          <div className="loading">Loading...</div>
        ) : !selectedServer ? (
          <div className="server-list">
            {servers.map(server => (
              <button key={server.id} className="server-item" onClick={() => selectServer(server)}>
                <div className="server-icon">
                  {server.iconUrl ? <img src={server.iconUrl} alt="" /> : server.name.charAt(0)}
                </div>
                <div className="server-info">
                  <span className="server-name">{server.name}</span>
                </div>
                <ChevronRight size={20} className="chevron" />
              </button>
            ))}
          </div>
        ) : (
          <div className="channel-list">
            {channels.map(channel => (
              <button key={channel.id} className="channel-item">
                <Mic size={20} className="channel-icon" />
                <span className="channel-name">{channel.name}</span>
                <Volume2 size={16} className="volume-icon" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="footer-actions">
        <div className="action-hint">
          <span className="button-a">A</span> Select
        </div>
        <div className="action-hint">
          <span className="button-b">B</span> Back
        </div>
      </div>
    </div>
  );
};

export default Content;
