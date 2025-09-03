import { createSlice, PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AuthState {
  token: string | null;
  isLoading: boolean;
}

const initialState: AuthState = {
  token: null,
  isLoading: true,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<string | null>) => {
      state.token = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export const { setCredentials, setLoading } = authSlice.actions;

export const checkLoginStatus = createAsyncThunk(
  'auth/checkLoginStatus',
  async (_, { dispatch }) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const token = await AsyncStorage.getItem('userToken');
      console.log(token)
      dispatch(setCredentials(token));
    } catch (error) {
      console.error('Error checking login status:', error);
    } finally {
      dispatch(setLoading(false));
    }
  }
);

export const signIn = createAsyncThunk(
  'auth/signIn',
  async (token: string, { dispatch }) => {
    try {
      await AsyncStorage.setItem('userToken', token);
      dispatch(setCredentials(token));
    } catch (error) {
      console.error('Error signing in:', error);
      throw error;
    }
  }
);

export const signOut = createAsyncThunk(
  'auth/signOut',
  async (_, { dispatch }) => {
    try {
      await AsyncStorage.removeItem('userToken');
      dispatch(setCredentials(null));
    } catch (error) {
      console.error('Error signing out:', error);
      throw error;
    }
  }
);

export default authSlice.reducer;