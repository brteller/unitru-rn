# Authentication Setup Guide

## Overview
This app includes a loading screen and login screen with Google and Apple SSO authentication.

## Features
- **Splash Screen**: University blue background with app logo and tagline, shows for 3 seconds
- **Loading Screen**: White background with centered app logo, shows for 2 seconds while checking authentication
- **Login Screen**: University blue background with Google and Apple authentication options
- **Authentication Flow**: Uses expo-auth-session for Google OAuth and expo-apple-authentication for Apple Sign-In

## Setup Requirements

### 1. Google OAuth Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable Google+ API
4. Go to Credentials → Create Credentials → OAuth 2.0 Client IDs
5. Configure OAuth consent screen
6. Add your app's bundle identifier
7. Copy the Client ID and replace `YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com` in `app/login.tsx`

### 2. Apple Sign-In Setup (iOS only)
1. Go to [Apple Developer](https://developer.apple.com/)
2. Enable Sign In with Apple capability for your app
3. Configure your app's entitlements

### 3. Required Images
- No additional images required - the app uses a built-in university blue background
- Google button uses a styled placeholder with "G" text
- App logo uses the existing `assets/images/icon.png`

## Configuration

### App Scheme
The app uses the scheme `unitru` for OAuth redirects. Make sure this matches your app configuration.

### Environment Variables
Consider moving sensitive configuration to environment variables:
```bash
GOOGLE_CLIENT_ID=your_client_id_here
```

## Usage

### Authentication Flow
1. App starts with splash screen (3 seconds)
2. After splash, transitions to loading screen (2 seconds)
3. Loading screen checks for `unitru_user_id` token
4. If no token: Shows login screen
5. If token exists: Shows main app (tabs view)
6. User selects Google or Apple authentication
7. Upon successful authentication, user token (`unitru_user_id`) is stored
8. User is redirected to main app (tabs view)
9. Authentication state is persisted using AsyncStorage with the actual user token

### Sign Out
Users can sign out from the home screen using the sign-out button.

## Dependencies
- `expo-auth-session` - Google OAuth
- `expo-apple-authentication` - Apple Sign-In
- `@react-native-async-storage/async-storage` - Persistent storage
- `expo-web-browser` - OAuth web flow
- `nativewind` - Tailwind CSS for React Native
- `tailwindcss` - CSS framework

## Troubleshooting

### Common Issues
1. **Google OAuth fails**: Check client ID and redirect URI configuration
2. **Apple Sign-In not working**: Verify Apple Developer account setup and app capabilities
3. **Authentication state not persisting**: Check AsyncStorage permissions

### Testing
- Test on both iOS and Android devices
- Verify OAuth flow works in development and production
- Test authentication state persistence across app restarts
