import { create } from 'zustand';
import { PingFeedItem, PingResponse, PingType } from '../types/models';
import { MOCK_FEED_PINGS } from '../utils/mockData';

interface SendPingData {
  type: PingType;
  message?: string;
  placeName?: string;
  latitude?: number;
  longitude?: number;
  recipientIds: string[];
}

interface PingState {
  feedPings: PingFeedItem[];
  sentPings: PingFeedItem[];
  isLoading: boolean;
  isRefreshing: boolean;
  fetchFeed: (refresh?: boolean) => Promise<void>;
  sendPing: (data: SendPingData, sender: { id: string; username: string; displayName: string }) => Promise<void>;
  respondToPing: (pingId: string, response: PingResponse) => Promise<void>;
}

export const usePingStore = create<PingState>((set, get) => ({
  feedPings: [...MOCK_FEED_PINGS],
  sentPings: [],
  isLoading: false,
  isRefreshing: false,

  fetchFeed: async (refresh = false) => {
    if (refresh) set({ isRefreshing: true });
    else set({ isLoading: true });
    await new Promise((r) => setTimeout(r, 600));
    const now = new Date();
    const valid = get().feedPings.filter((p) => new Date(p.expiresAt) > now);
    set({ feedPings: valid, isLoading: false, isRefreshing: false });
  },

  sendPing: async (data, sender) => {
    await new Promise((r) => setTimeout(r, 800));
    const newPing: PingFeedItem = {
      id: `ping-${Date.now()}`,
      sender,
      type: data.type,
      message: data.message,
      placeName: data.placeName,
      latitude: data.latitude,
      longitude: data.longitude,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
      myResponse: null,
      responses: { joined: 0, declined: 0, pending: data.recipientIds.length },
    };
    set((s) => ({ sentPings: [newPing, ...s.sentPings] }));
  },

  respondToPing: async (pingId, response) => {
    await new Promise((r) => setTimeout(r, 300));
    set((s) => ({
      feedPings: s.feedPings.map((p) => {
        if (p.id !== pingId) return p;
        const r = { ...p.responses };
        if (p.myResponse === 'joined') r.joined--;
        else if (p.myResponse === 'declined') r.declined--;
        else r.pending--;
        if (response === 'joined') r.joined++;
        else if (response === 'declined') r.declined++;
        else r.pending++;
        return { ...p, myResponse: response, responses: r };
      }),
    }));
  },
}));
