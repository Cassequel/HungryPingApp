export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type FriendsStackParamList = {
  FriendsList: undefined;
  AddFriend: undefined;
};

export type MainTabParamList = {
  Feed: undefined;
  Ping: { preSelectedFriendId?: string } | undefined;
  Friends: undefined;
  Profile: undefined;
};
