import { create } from 'zustand';
import { Friend, FriendRequest, SearchUser } from '../types/models';
import { MOCK_FRIENDS, MOCK_PENDING_REQUESTS, MOCK_SEARCH_USERS } from '../utils/mockData';

interface FriendState {
  friends: Friend[];
  pendingRequests: FriendRequest[];
  searchResults: SearchUser[];
  isLoading: boolean;
  isSearching: boolean;
  fetchFriends: () => Promise<void>;
  sendFriendRequest: (userId: string) => Promise<void>;
  acceptRequest: (friendshipId: string) => Promise<void>;
  rejectRequest: (friendshipId: string) => Promise<void>;
  removeFriend: (friendshipId: string) => Promise<void>;
  searchUsers: (query: string) => Promise<void>;
}

export const useFriendStore = create<FriendState>((set, get) => ({
  friends: [...MOCK_FRIENDS],
  pendingRequests: [...MOCK_PENDING_REQUESTS],
  searchResults: [],
  isLoading: false,
  isSearching: false,

  fetchFriends: async () => {
    set({ isLoading: true });
    await new Promise((r) => setTimeout(r, 500));
    set({ isLoading: false });
  },

  sendFriendRequest: async (userId) => {
    await new Promise((r) => setTimeout(r, 400));
    set((s) => ({
      searchResults: s.searchResults.map((u) =>
        u.id === userId ? { ...u, friendshipStatus: 'pending_sent' as const } : u
      ),
    }));
  },

  acceptRequest: async (friendshipId) => {
    await new Promise((r) => setTimeout(r, 400));
    const req = get().pendingRequests.find((r) => r.friendshipId === friendshipId);
    if (!req) return;
    const newFriend: Friend = {
      friendshipId,
      user: { ...req.user, isOnline: false },
      since: new Date().toISOString(),
    };
    set((s) => ({
      pendingRequests: s.pendingRequests.filter((r) => r.friendshipId !== friendshipId),
      friends: [newFriend, ...s.friends],
    }));
  },

  rejectRequest: async (friendshipId) => {
    await new Promise((r) => setTimeout(r, 400));
    set((s) => ({
      pendingRequests: s.pendingRequests.filter((r) => r.friendshipId !== friendshipId),
    }));
  },

  removeFriend: async (friendshipId) => {
    await new Promise((r) => setTimeout(r, 400));
    set((s) => ({ friends: s.friends.filter((f) => f.friendshipId !== friendshipId) }));
  },

  searchUsers: async (query) => {
    if (!query || query.length < 2) {
      set({ searchResults: [] });
      return;
    }
    set({ isSearching: true });
    await new Promise((r) => setTimeout(r, 350));
    const q = query.toLowerCase();
    const results = MOCK_SEARCH_USERS.filter(
      (u) => u.username.includes(q) || u.displayName.toLowerCase().includes(q)
    );
    set({ searchResults: results, isSearching: false });
  },
}));
