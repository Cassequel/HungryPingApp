import { Friend, FriendRequest, PingFeedItem, SearchUser, UserProfile } from '../types/models';

export const MOCK_USER: UserProfile = {
  id: 'user-1',
  username: 'aiden',
  displayName: 'Aiden',
  email: 'aiden@example.com',
  stats: { pingsSent: 47, friendCount: 3, daysSinceJoined: 34 },
};

function minutesAgo(min: number): string {
  return new Date(Date.now() - min * 60 * 1000).toISOString();
}

function expiresAt(createdIso: string): string {
  return new Date(new Date(createdIso).getTime() + 2 * 60 * 60 * 1000).toISOString();
}

const c1 = minutesAgo(8);
const c2 = minutesAgo(23);
const c3 = minutesAgo(45);
const c4 = minutesAgo(75);

export const MOCK_FEED_PINGS: PingFeedItem[] = [
  {
    id: 'ping-1',
    sender: { id: 'user-2', username: 'jakem', displayName: 'Jake M.' },
    type: 'going_to_eat',
    message: "Heading to Chick-fil-A on University, who's in?",
    placeName: 'Chick-fil-A',
    latitude: 40.2338,
    longitude: -111.6585,
    createdAt: c1,
    expiresAt: expiresAt(c1),
    myResponse: null,
    responses: { joined: 2, declined: 1, pending: 3 },
  },
  {
    id: 'ping-2',
    sender: { id: 'user-3', username: 'sarahk', displayName: 'Sarah K.' },
    type: 'hungry',
    message: 'Starving rn 😩 anyone down to grab food?',
    createdAt: c2,
    expiresAt: expiresAt(c2),
    myResponse: 'joined',
    responses: { joined: 1, declined: 0, pending: 2 },
  },
  {
    id: 'ping-3',
    sender: { id: 'user-2', username: 'jakem', displayName: 'Jake M.' },
    type: 'going_to_eat',
    message: 'Grabbing Subway if anyone wants to come',
    placeName: 'Subway',
    latitude: 40.2341,
    longitude: -111.66,
    createdAt: c3,
    expiresAt: expiresAt(c3),
    myResponse: 'declined',
    responses: { joined: 0, declined: 2, pending: 1 },
  },
  {
    id: 'ping-4',
    sender: { id: 'user-4', username: 'ryanb', displayName: 'Ryan B.' },
    type: 'hungry',
    createdAt: c4,
    expiresAt: expiresAt(c4),
    myResponse: null,
    responses: { joined: 1, declined: 3, pending: 0 },
  },
];

export const MOCK_FRIENDS: Friend[] = [
  {
    friendshipId: 'fs-1',
    user: { id: 'user-2', username: 'jakem', displayName: 'Jake M.', isOnline: true },
    since: minutesAgo(60 * 24 * 14),
  },
  {
    friendshipId: 'fs-2',
    user: { id: 'user-3', username: 'sarahk', displayName: 'Sarah K.', isOnline: false },
    since: minutesAgo(60 * 24 * 30),
  },
  {
    friendshipId: 'fs-3',
    user: { id: 'user-4', username: 'ryanb', displayName: 'Ryan B.', isOnline: true },
    since: minutesAgo(60 * 24 * 7),
  },
];

export const MOCK_PENDING_REQUESTS: FriendRequest[] = [
  {
    friendshipId: 'fs-4',
    user: { id: 'user-5', username: 'emilyr', displayName: 'Emily R.' },
    type: 'incoming',
    createdAt: minutesAgo(60 * 3),
  },
];

export const MOCK_SEARCH_USERS: SearchUser[] = [
  { id: 'user-6', username: 'alexj', displayName: 'Alex J.', friendshipStatus: 'none' },
  { id: 'user-7', username: 'laurab', displayName: 'Laura B.', friendshipStatus: 'pending_sent' },
  { id: 'user-2', username: 'jakem', displayName: 'Jake M.', friendshipStatus: 'accepted' },
  { id: 'user-3', username: 'sarahk', displayName: 'Sarah K.', friendshipStatus: 'accepted' },
  { id: 'user-5', username: 'emilyr', displayName: 'Emily R.', friendshipStatus: 'pending_received' },
  { id: 'user-8', username: 'connort', displayName: 'Connor T.', friendshipStatus: 'none' },
];
