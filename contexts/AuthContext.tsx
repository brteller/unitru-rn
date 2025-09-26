import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  authProvider: string | null;
  userId: string | null;
  signIn: (provider: string, token: string) => Promise<void>;
  signOut: () => Promise<void>;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authProvider, setAuthProvider] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      // Check for the actual user token
      const userToken = await AsyncStorage.getItem('unitru_user_id');
      
      if (userToken) {
        // User has a valid token, they're authenticated
        setIsAuthenticated(true);
        setUserId(userToken);
        
        // Get the auth provider if available
        const provider = await AsyncStorage.getItem('authProvider');
        setAuthProvider(provider);
      } else {
        // No token found, user is not authenticated
        setIsAuthenticated(false);
        setUserId(null);
        setAuthProvider(null);
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
      setIsAuthenticated(false);
      setUserId(null);
      setAuthProvider(null);
    } finally {
      setIsLoading(false);
    }
  };

  const signIn = async (provider: string, token: string) => {
    try {
      // Store the actual user token
      await AsyncStorage.setItem('unitru_user_id', token);
      await AsyncStorage.setItem('authProvider', provider);
      
      setIsAuthenticated(true);
      setUserId(token);
      setAuthProvider(provider);
      
      // Navigate to main app
      router.replace('/(tabs)');
    } catch (error) {
      console.error('Error signing in:', error);
      throw error;
    }
  };

  const signOut = async () => {
    try {
      // Remove all auth-related data
      await AsyncStorage.multiRemove([
        'unitru_user_id',
        'authProvider'
      ]);
      
      setIsAuthenticated(false);
      setUserId(null);
      setAuthProvider(null);
      
      // Navigate back to login
      router.replace('/login');
    } catch (error) {
      console.error('Error signing out:', error);
      throw error;
    }
  };

  const value = {
    isAuthenticated,
    authProvider,
    userId,
    signIn,
    signOut,
    isLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
