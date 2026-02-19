export type PingType = 'hungry' | 'going_to_eat';
export type PingResponse = 'joined' | 'declined' | null;
export type FriendshipStatus = 'none' | 'pending_sent' | 'pending_received' | 'accepted';

export interface UserProfile {
  id: string;
  username: string;
  displayName: string;
  email: string;
  profileImageUrl?: string;
  stats: {
    pingsSent: number;
    friendCount: number;
    daysSinceJoined: number;
  };
}

export interface Friend {
  friendshipId: string;
  user: {
    id: string;
    username: string;
    displayName: string;
    profileImageUrl?: string;
    isOnline: boolean;
  };
  since: string;
}

export interface FriendRequest {
  friendshipId: string;
  user: {
    id: string;
    username: string;
    displayName: string;
    profileImageUrl?: string;
  };
  type: 'incoming' | 'outgoing';
  createdAt: string;
}

export interface PingFeedItem {
  id: string;
  sender: {
    id: string;
    username: string;
    displayName: string;
    profileImageUrl?: string;
  };
  type: PingType;
  message?: string;
  placeName?: string;
  latitude?: number;
  longitude?: number;
  createdAt: string;
  expiresAt: string;
  myResponse: PingResponse;
  responses: {
    joined: number;
    declined: number;
    pending: number;
  };
}

export interface SearchUser {
  id: string;
  username: string;
  displayName: string;
  profileImageUrl?: string;
  friendshipStatus: FriendshipStatus;
}
