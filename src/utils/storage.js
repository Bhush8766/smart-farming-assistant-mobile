
import AsyncStorage from "@react-native-async-storage/async-storage";

const TOKEN_KEY = "smart_farming_token";
const USER_KEY = "smart_farming_user";

// Save authentication token
export const saveToken = async (token) => {
  try {
    await AsyncStorage.setItem(TOKEN_KEY, token);
  } catch (error) {
    console.log("Error saving token:", error);
    throw error;
  }
};

// Get authentication token
export const getToken = async () => {
  try {
    return await AsyncStorage.getItem(TOKEN_KEY);
  } catch (error) {
    console.log("Error getting token:", error);
    return null;
  }
};

// Save farmer information
export const saveUser = async (user) => {
  try {
    await AsyncStorage.setItem(
      USER_KEY,
      JSON.stringify(user)
    );
  } catch (error) {
    console.log("Error saving user:", error);
    throw error;
  }
};

// Get farmer information
export const getUser = async () => {
  try {
    const user = await AsyncStorage.getItem(USER_KEY);

    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.log("Error getting user:", error);
    return null;
  }
};

// Remove login information
export const clearStorage = async () => {
  try {
    await AsyncStorage.multiRemove([
      TOKEN_KEY,
      USER_KEY
    ]);
  } catch (error) {
    console.log("Error clearing storage:", error);
    throw error;
  }
};
