import axios from 'axios';
import type { AxiosInstance } from 'axios';

export interface FluxerServer {
  id: string;
  name: string;
  iconUrl?: string;
}

export interface FluxerChannel {
  id: string;
  name: string;
  type: 'text' | 'voice';
  serverId: string;
}

export class FluxerService {
  private api: AxiosInstance;

  constructor(baseUrl: string) {
    this.api = axios.create({ baseURL: baseUrl });
  }

  async login(username: string, password: string): Promise<string> {
    try {
      const response = await this.api.post('/auth/login', { username, password });
      const token = response.data.token;
      this.api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      return token;
    } catch (error) {
      console.error('Login failed', error);
      throw error;
    }
  }

  async fetchServers(): Promise<FluxerServer[]> {
    const response = await this.api.get('/servers');
    return response.data;
  }

  async fetchChannels(serverId: string): Promise<FluxerChannel[]> {
    const response = await this.api.get(`/servers/${serverId}/channels`);
    return response.data;
  }
}
