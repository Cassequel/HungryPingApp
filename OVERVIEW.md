# HungryPing — Frontend Overview

> Current state, implementation notes, and the road to production.

---

## What the App Does Right Now

HungryPing is a fully navigable React Native frontend that runs in Expo Go. All screens are functional and wired together with local mock data — no backend is required to run it. Every interaction (login, sending a ping, responding, adding a friend) is simulated with realistic async delays so the app feels live.

### Auth Flow

- **Login screen** — accepts any non-empty username/password. The credentials are not validated against a server; any input signs you in. Auth state is persisted to the device via `expo-secure-store`, so you stay logged in across app restarts.
- **Register screen** — runs full client-side validation before accepting the form: username must match `[a-z0-9_]{3,30}`, email must be a valid format, password needs at least 8 characters with one uppercase letter and one number. A successful registration creates a new user profile in memory and stores it.
- Signing out clears the stored token and user data, returning to the login screen.

### Feed Screen

- Loads four pre-seeded pings on mount (with a simulated 600ms network delay and a pull-to-refresh spinner).
- Each ping card shows the sender's name and initials avatar, a "HUNGRY" or restaurant name badge, an optional message, time since sent, and time remaining before the ping expires.
- Tapping the green location badge on a "Going to Eat" ping expands a location detail card showing the place name and coordinates.
- Response counts (joined / declined / pending) are shown inline.
- Tapping "I'm in! 🙌" or "Can't rn" updates the response immediately in local state. Tapping your active response again toggles it off.
- Pings that have passed their `expiresAt` timestamp show an "Expired" banner and the action buttons are hidden.

### Send Ping Screen

- Two large tap targets let you choose between **I'm Hungry** (orange) and **Going to Eat** (green).
- Selecting "Going to Eat" reveals a location picker with a search bar and six restaurant quick-pick chips (Chick-fil-A, Chipotle, Panda Express, Subway, Raising Cane's, In-N-Out). Picking one populates the place name and coordinates.
- An optional freeform message field (200 character limit with live counter).
- A recipient picker lists all friends with checkboxes and an "All Friends" shortcut. A search bar filters the list. The send button label updates live to show how many friends are selected.
- On send, an alert confirms success and navigates to the Feed tab. The form resets to its default state.

### Friends Screen

- Shows a pending requests section (yellow tint) at the top when there are incoming requests. Accept and reject buttons are wired to update state immediately.
- Below that, all accepted friends are listed with an online/offline indicator dot on their avatar.
- Each friend has a quick "Ping" button that navigates directly to the Send Ping tab.
- A search bar filters the friend list by name or username.
- The tab bar badge on the Friends tab shows the count of pending incoming requests.

### Add Friend Screen

- Debounced search (500ms) queries the mock user list by name or username.
- Each result shows the correct action button based on relationship status:
  - `none` → "Add Friend" (orange, sends a request and changes to "Requested")
  - `pending_sent` → "Requested" (disabled)
  - `pending_received` → "Accept" (green)
  - `accepted` → "Friends ✓" (disabled)

### Profile Screen

- Shows the logged-in user's avatar (gradient, initials-based), display name, username, and three stats: pings sent, friend count, and days active.
- A settings menu lists five categories (Notifications, Appearance, Privacy, Location, Help & Support). Each row taps to an alert noting the setting is coming in v2.
- A "Sign Out" button at the bottom triggers a confirmation alert before clearing auth state.

---

## How It Was Written

### Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | React Native via Expo SDK 54 | Runs on iOS and Android from one codebase; Expo Go means zero native build step during development |
| Language | TypeScript (strict mode) | Catches shape mismatches between API responses, stores, and components at compile time |
| Navigation | React Navigation v7 (native stack + bottom tabs) | Matches the spec exactly; native-stack gives genuine native animation feel |
| State | Zustand v5 | Minimal boilerplate; stores are plain objects with actions, no reducers or providers |
| Persistence | expo-secure-store | Encrypted on-device storage for auth tokens; works in Expo Go without a native build |
| Gradients | expo-linear-gradient | Ships inside Expo Go; used for the login background, buttons, and avatar backgrounds |
| Icons | @expo/vector-icons (Ionicons) | Bundled with Expo; no additional linking |

### Project Structure

```
HungryPingApp/
├── App.tsx                        Entry point — NavigationContainer + auth hydration
├── index.ts                       Expo entry shim (registerRootComponent)
└── src/
    ├── theme/
    │   ├── colors.ts              Full palette from the spec (background, accent, green, etc.)
    │   ├── typography.ts          8-level type scale (displayLarge → micro)
    │   └── spacing.ts             4px base unit scale + border radius tokens
    ├── types/
    │   └── models.ts              Shared TypeScript interfaces (UserProfile, PingFeedItem, Friend, etc.)
    ├── utils/
    │   ├── mockData.ts            Pre-seeded users, pings, friends, and search results
    │   └── formatTime.ts          timeAgo() and timeRemaining() helpers
    ├── store/
    │   ├── authStore.ts           Login, register, logout, token hydration from SecureStore
    │   ├── pingStore.ts           Feed pings, send ping, respond to ping
    │   └── friendStore.ts         Friends list, pending requests, accept/reject, user search
    ├── navigation/
    │   ├── AppNavigator.tsx       Switches between Auth and Main stacks based on auth state
    │   ├── AuthNavigator.tsx      Stack: Login → Register
    │   ├── MainTabNavigator.tsx   Bottom tabs: Feed / Ping / Friends (nested stack) / Profile
    │   └── types.ts               Typed param lists for all navigators
    ├── components/
    │   ├── ui/                    Button, Input, Avatar, Badge, LoadingSpinner
    │   ├── feed/                  PingCard, EmptyFeed
    │   ├── ping/                  PingTypeSelector, LocationPicker, RecipientPicker
    │   └── friends/               FriendListItem, PendingRequestItem
    └── screens/
        ├── auth/                  LoginScreen, RegisterScreen
        ├── feed/                  FeedScreen
        ├── ping/                  SendPingScreen
        ├── friends/               FriendsScreen, AddFriendScreen
        └── profile/               ProfileScreen
```

### Key Design Decisions

**Mock-first architecture.** All three Zustand stores are initialized with mock data and simulate API latency with `setTimeout`. This lets the full UI be exercised without any backend. When the real API is ready, each store action replaces its `setTimeout` block with an `axios` (or `fetch`) call — no component code changes required.

**Avatar initials system.** Rather than requiring image uploads for a prototype, the `Avatar` component generates a two-letter initials badge with a deterministic gradient color based on the first character of the name. This means every user has a visually distinct, consistent avatar with no server dependency.

**Expandable ping cards.** The "Going to Eat" location detail is hidden by default to keep the feed compact. Tapping the green badge toggles a location sub-card in place. This avoids a full navigation push for a small amount of information.

**Togglable responses.** Tapping your active response ("I'm in!" when already joined) sends `null` as the response, rolling back to pending. This matches the spec's data model (`PingResponse = 'joined' | 'declined' | null`) and feels more natural than forcing a modal.

**Typed navigation.** Every screen's `navigation` prop is typed against the specific param list it belongs to (`AuthStackParamList`, `FriendsStackParamList`, `MainTabParamList`). TypeScript will error if you try to navigate to a screen that doesn't exist in that navigator, which prevents runtime crashes from typos.

---

## Next Steps — Connecting to the Real Backend

### 1. Set Up the API Client

Create `src/services/api.ts` with an Axios instance that reads `API_BASE_URL` from environment variables and attaches the JWT access token from the auth store to every request header. Add a response interceptor that catches 401 errors, calls `/auth/refresh`, rotates the stored tokens, and retries the original request. If the refresh also fails, clear auth state and navigate to Login.

```
src/services/
├── api.ts              Axios instance with JWT interceptor + refresh logic
├── authService.ts      POST /auth/login, /auth/register, /auth/refresh
├── pingService.ts      GET /pings/feed, POST /pings, PUT /pings/{id}/respond
└── friendService.ts    GET /friends, POST /friends/request, PUT /friends/{id}/accept, etc.
```

### 2. Replace Store Mock Calls

Each store action currently has a `setTimeout` where the API call belongs. Replace them one at a time:

```typescript
// Before (mock)
login: async (usernameOrEmail, password) => {
  await new Promise((r) => setTimeout(r, 800));
  // ...set mock user
},

// After (real)
login: async (usernameOrEmail, password) => {
  const res = await authService.login(usernameOrEmail, password);
  await SecureStore.setItemAsync('refresh_token', res.refreshToken);
  set({ user: res.user, accessToken: res.accessToken, isAuthenticated: true });
},
```

No component code changes are needed because the store interface stays the same.

### 3. Add Push Notifications

The spec uses Firebase Cloud Messaging. For Expo Go, use `expo-notifications` during development (it works without a native build). For production, switch to `@react-native-firebase/messaging` via an EAS custom build.

Steps:
- Request notification permissions on app launch
- Register the device token and PUT it to `/users/device-token`
- Handle foreground notifications with an in-app toast/banner
- Handle background notification taps by navigating to the relevant screen based on `data.type`

### 4. Add Real Maps

Install `react-native-maps` (`npx expo install react-native-maps`). Replace the location detail card in `PingCard` with a compact `MapView` showing a single `Marker` at the ping's coordinates. Expo Go includes the native maps renderer, so this works without a custom build.

### 5. Swap Location Picker for Google Places

Replace the hardcoded chip list in `LocationPicker` with `react-native-google-places-autocomplete`. Requires a Google Places API key in `.env`. The component interface stays the same — it just calls `onSelect(name, lat, lng)` with real data.

### 6. Build the Real Backend

Follow the spec's Phase 1–3 build order:
- Scaffold the ASP.NET Core project with JWT auth, EF Core + PostgreSQL, and the four controllers (Auth, Users, Friends, Pings)
- Implement the `PingExpirationService` background job
- Hook up Firebase Admin SDK for sending FCM messages on ping creation and responses
- Deploy to Azure App Service or AWS Elastic Beanstalk

### 7. Production Build

Once the backend is live and native modules are needed:
- Set up EAS Build (`eas build --profile development`)
- Configure `eas.json` with the Google Places key and Firebase `google-services.json` / `GoogleService-Info.plist`
- Submit to App Store and Google Play with `eas submit`

### 8. v2 Features

From the spec's backlog, in rough priority order:

| Feature | Effort | Notes |
|---|---|---|
| Groups | Medium | Schema and API are already specced; UI is a new screen + `GroupSection` in RecipientPicker |
| Map View tab | Medium | Full-screen MapView showing all active "going to eat" pings from friends |
| Custom statuses | Low | Extend `PingType` enum; update PingTypeSelector with more options |
| Ping history | Low | New "Sent" tab in Profile using the existing `/pings/sent` endpoint |
| Quick replies | Medium | Free-text response field in PingCard; backend needs a new `message` column on PingRecipient |
| Ping scheduling | High | Requires a scheduled job on the backend and a datetime picker in SendPingScreen |
| Home screen widgets | High | iOS WidgetKit / Android App Widgets; separate native target |

---

## Running the App

```bash
cd HungryPingApp
npx expo start
```

Scan the QR code in Expo Go (iOS or Android). Your phone and computer must be on the same WiFi network.

**Demo credentials:** any non-empty username and password work at the login screen.
