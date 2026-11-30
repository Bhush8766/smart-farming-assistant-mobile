
import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import api from "../services/api";

import {
  getToken,
  getUser,
  saveToken,
  saveUser,
  clearStorage
} from "../utils/storage";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore saved login session
  useEffect(() => {
    const loadSession = async () => {
      try {
        const savedToken = await getToken();
        const savedUser = await getUser();

        if (savedToken) {
          setToken(savedToken);
          setUser(savedUser);
        }
      } catch (error) {
        console.log("Session loading error:", error.message);
      } finally {
        setLoading(false);
      }
    };

    loadSession();
  }, []);

  // Login user
  const signIn = async (credentials) => {
    const response = await api.post("/auth/login", credentials);
    const data = response.data;

    const authToken = data.token || data.accessToken;

    if (!authToken) {
      throw new Error(
        "Login response does not contain an authentication token."
      );
    }

    await saveToken(authToken);

    const loggedInUser = data.user || null;

    if (loggedInUser) {
      await saveUser(loggedInUser);
    }

    setToken(authToken);
    setUser(loggedInUser);

    return data;
  };

  // Register new user
  const register = async (userData) => {
    const response = await api.post("/auth/register", userData);
    const data = response.data;

    const authToken = data.token || data.accessToken;

    if (authToken) {
      await saveToken(authToken);

      const registeredUser = data.user || null;

      if (registeredUser) {
        await saveUser(registeredUser);
      }

      setToken(authToken);
      setUser(registeredUser);
    }

    return data;
  };

  // Update logged-in user's profile
  const updateProfile = async (profileData) => {
    try {
      const response = await api.put(
        "/auth/profile",
        profileData
      );

      const updatedUser =
        response.data.user || response.data;

      // Update local storage
      await saveUser(updatedUser);

      // Update application state
      setUser(updatedUser);

      return updatedUser;
    } catch (error) {
      console.log(
        "Profile Update Error:",
        error.response?.data || error.message
      );

      throw error;
    }
  };

  // Logout user
  const signOut = async () => {
    await clearStorage();

    setToken(null);
    setUser(null);
  };

  // Refresh user profile
  const refreshUser = async () => {
    const response = await api.get("/auth/profile");

    const profile = response.data.user || response.data;

    setUser(profile);
    await saveUser(profile);

    return profile;
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        loading,
        isAuthenticated: Boolean(token),
        signIn,
        register,
        updateProfile,
        signOut,
        refreshUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook
export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
};
