import { useAuth } from '@/contexts/AuthContext';
import * as AppleAuthentication from 'expo-apple-authentication';
import * as AuthSession from 'expo-auth-session';
import { Image } from 'expo-image';
import * as WebBrowser from 'expo-web-browser';
import React, { useCallback, useEffect, useState } from 'react';
import {
    Alert,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

// Configure WebBrowser for auth
WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen() {
  const [isLoading, setIsLoading] = useState(false);
  const { signIn } = useAuth();

  const handleGoogleAuthSuccess = useCallback(async (params: any) => {
    try {
      setIsLoading(true);
      // Here you would typically exchange the authorization code for tokens
      // and authenticate with your backend
      console.log('Google auth success:', params);
      
      // For now, we'll use the authorization code as a placeholder token
      // In production, you'd exchange this for a real token from your API
      const token = params.code || 'google_auth_' + Date.now();
      
      // Use the auth context to sign in with the token
      await signIn('google', token);
    } catch (error) {
      console.error('Google auth error:', error);
      Alert.alert('Authentication Error', 'Failed to authenticate with Google');
    } finally {
      setIsLoading(false);
    }
  }, [signIn]);

  // Google OAuth configuration
  const [request, response, promptAsync] = AuthSession.useAuthRequest(
    {
      clientId: 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com', // Replace with your Google Client ID
      scopes: ['openid', 'profile', 'email'],
      redirectUri: AuthSession.makeRedirectUri({
        scheme: 'unitru',
      }),
    },
    { authorizationEndpoint: 'https://accounts.google.com/oauth/authorize' }
  );

  useEffect(() => {
    if (response?.type === 'success') {
      handleGoogleAuthSuccess(response.params);
    }
  }, [response, handleGoogleAuthSuccess]);

  const handleAppleAuth = async () => {
    try {
      setIsLoading(true);
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
      });

      // Here you would typically authenticate with your backend
      console.log('Apple auth success:', credential);
      
      // For now, we'll use the user ID as a placeholder token
      // In production, you'd exchange this for a real token from your API
      const token = credential.user || 'apple_auth_' + Date.now();
      
      // Use the auth context to sign in with the token
      await signIn('apple', token);
    } catch (error: any) {
      if (error.code === 'ERR_CANCELED') {
        // User cancelled
        return;
      }
      console.error('Apple auth error:', error);
      Alert.alert('Authentication Error', 'Failed to authenticate with Apple');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    if (request) {
      promptAsync();
    }
  };

  return (
    <View style={styles.background}>
      <View style={styles.overlay} />
      <View style={styles.container}>
        <View style={styles.logoContainer}>
          <Image
            source={require('../assets/images/icon.png')}
            style={styles.logo}
            contentFit="contain"
          />
          <Text style={styles.title}>UniTru</Text>
          <Text style={styles.subtitle}>Your University Trust Platform</Text>
        </View>

        <View style={styles.authContainer}>
          <TouchableOpacity
            style={styles.googleButton}
            onPress={handleGoogleSignIn}
            disabled={isLoading}
          >
            <View style={styles.googleIconPlaceholder}>
              <Text style={styles.googleIconText}>G</Text>
            </View>
            <Text style={styles.googleButtonText}>
              Continue with Google
            </Text>
          </TouchableOpacity>

          {Platform.OS === 'ios' && (
            <View style={styles.appleButton}>
              <AppleAuthentication.AppleAuthenticationButton
                buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN}
                buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.BLACK}
                cornerRadius={8}
                style={styles.appleButtonInner}
                onPress={handleAppleAuth}
              />
            </View>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1e3a8a', // University blue background
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  container: {
    width: '80%',
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    zIndex: 1,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  authContainer: {
    width: '100%',
    alignItems: 'center',
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#DB4437',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    width: '100%',
    marginBottom: 16,
  },
  googleIconPlaceholder: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  googleIconText: {
    color: '#DB4437',
    fontSize: 16,
    fontWeight: 'bold',
  },
  googleButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  appleButton: {
    width: '100%',
    alignItems: 'center',
  },
  appleButtonInner: {
    width: '100%',
    height: 48,
  },
});
