import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Language, User } from '../types';
import { translations } from '../translations';
import axios from 'axios';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  user: User | null;
  token: string | null;
  login: (email: string, pass: string) => Promise<{ success: boolean; error?: string }>;
  register: (name: string, email: string, pass: string, phone?: string, companyName?: string) => Promise<{ success: boolean; error?: string }>;
  googleLogin: (email: string, name: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (profileData: Partial<User>) => Promise<{ success: boolean; error?: string }>;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  getTranslation: (key: string) => string;
  bookmarks: string[];
  toggleBookmark: (productId: string) => void;
  addInquiry: (productId: string, productTitle: string) => Promise<boolean>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const API_URL = '/api';

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const stored = localStorage.getItem('op_lang');
    if (stored === 'ru' || stored === 'uz' || stored === 'en') return stored;
    return 'ru';
  });

  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('op_lang', lang);
  };

  const getTranslation = (key: string): string => {
    const phrase = translations[key];
    if (!phrase) return key;
    return phrase[language] || phrase['ru'] || key;
  };

  useEffect(() => {
    const storedToken = localStorage.getItem('op_token');
    const storedUser = localStorage.getItem('op_user');

    if (storedToken && storedUser) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
      setToken(storedToken);
      try {
        const userData = JSON.parse(storedUser);
        setUser(userData);
        if (userData.bookmarks && Array.isArray(userData.bookmarks)) {
          setBookmarks(userData.bookmarks);
        }
      } catch (e) {
        console.error('Failed to parse stored user:', e);
        localStorage.removeItem('op_user');
        localStorage.removeItem('op_token');
        setUser(null);
        setBookmarks([]);
      }
    }
  }, []);

  const login = async (email: string, pass: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const response = await axios.post(`${API_URL}/auth/login/`, { email, password: pass });
      const { token: receivedToken, user: receivedUser } = response.data;

      if (receivedToken && receivedUser) {
        localStorage.setItem('op_token', receivedToken);
        localStorage.setItem('op_user', JSON.stringify(receivedUser));
        setToken(receivedToken);
        setUser(receivedUser);
        if (receivedUser.bookmarks && Array.isArray(receivedUser.bookmarks)) {
          setBookmarks(receivedUser.bookmarks);
        }
        axios.defaults.headers.common['Authorization'] = `Bearer ${receivedToken}`;
        return { success: true };
      } else {
        return { success: false, error: 'Invalid response from server' };
      }
    } catch (err: any) {
      console.error('Login error:', err);
      return {
        success: false,
        error: err.response?.data?.message || 'Login failed. Please check credentials.'
      };
    }
  };

  const register = async (
    name: string,
    email: string,
    pass: string,
    phone?: string,
    companyName?: string
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      const response = await axios.post(`${API_URL}/auth/register/`, {
        name,
        email,
        password: pass,
        phone,
        companyName
      });
      const { token: receivedToken, user: receivedUser } = response.data;

      if (receivedToken && receivedUser) {
        localStorage.setItem('op_token', receivedToken);
        localStorage.setItem('op_user', JSON.stringify(receivedUser));
        setToken(receivedToken);
        setUser(receivedUser);
        setBookmarks([]);
        axios.defaults.headers.common['Authorization'] = `Bearer ${receivedToken}`;
        return { success: true };
      } else {
        return { success: false, error: 'Invalid response from server' };
      }
    } catch (err: any) {
      console.error('Register error:', err);
      return {
        success: false,
        error: err.response?.data?.message || 'Registration failed. Please enter valid information.'
      };
    }
  };

  const googleLogin = async (email: string, name: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const response = await axios.post(`${API_URL}/auth/google/`, { email, name });
      const { token: receivedToken, user: receivedUser } = response.data;

      if (receivedToken && receivedUser) {
        localStorage.setItem('op_token', receivedToken);
        localStorage.setItem('op_user', JSON.stringify(receivedUser));
        setToken(receivedToken);
        setUser(receivedUser);
        if (receivedUser.bookmarks && Array.isArray(receivedUser.bookmarks)) {
          setBookmarks(receivedUser.bookmarks);
        }
        axios.defaults.headers.common['Authorization'] = `Bearer ${receivedToken}`;
        return { success: true };
      } else {
        return { success: false, error: 'Invalid response from server' };
      }
    } catch (err: any) {
      console.error('Google login error:', err);
      return {
        success: false,
        error: err.response?.data?.message || 'Google Auth flow failed. Retry.'
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('op_token');
    localStorage.removeItem('op_user');
    setToken(null);
    setUser(null);
    setBookmarks([]);
    delete axios.defaults.headers.common['Authorization'];
  };

  const updateProfile = async (profileData: Partial<User>): Promise<{ success: boolean; error?: string }> => {
    try {
      const response = await axios.put(`${API_URL}/profile/`, profileData);
      if (response.data && response.data.user) {
        setUser(response.data.user);
        localStorage.setItem('op_user', JSON.stringify(response.data.user));
        return { success: true };
      }
      return { success: false, error: 'Database synchronization issue.' };
    } catch (err: any) {
      console.error('Update profile error:', err);
      return {
        success: false,
        error: err.response?.data?.message || 'Failed to update profile details.'
      };
    }
  };

  const toggleBookmark = async (productId: string) => {
    let updatedBookmarks: string[];
    if (bookmarks.includes(productId)) {
      updatedBookmarks = bookmarks.filter(id => id !== productId);
    } else {
      updatedBookmarks = [...bookmarks, productId];
    }
    setBookmarks(updatedBookmarks);

    if (user) {
      try {
        await axios.put(`${API_URL}/profile/`, { bookmarks: updatedBookmarks });
        const updatedUser = { ...user, bookmarks: updatedBookmarks };
        setUser(updatedUser);
        localStorage.setItem('op_user', JSON.stringify(updatedUser));
      } catch (err) {
        console.error('Failed to sync bookmarks to server profile:', err);
      }
    }
  };

  const addInquiry = async (productId: string, productTitle: string): Promise<boolean> => {
    if (!user) return false;
    try {
      const response = await axios.post(`${API_URL}/profile/inquiry/`, { productId, productTitle });
      if (response.data && response.data.user) {
        setUser(response.data.user);
        localStorage.setItem('op_user', JSON.stringify(response.data.user));
        return true;
      }
      return false;
    } catch (err) {
      console.error('Failed to submit product inquiry:', err);
      return false;
    }
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        user,
        token,
        login,
        register,
        googleLogin,
        logout,
        updateProfile,
        searchQuery,
        setSearchQuery,
        getTranslation,
        bookmarks,
        toggleBookmark,
        addInquiry,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used inside an AppProvider context.');
  }
  return context;
}