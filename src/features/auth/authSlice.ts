import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  user: { id: string; email: string } | null;
  status: 'idle' | 'loading' | 'authenticated' | 'error';
}

const initialState: AuthState = {
  user: null,
  status: 'idle',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<AuthState['user']>) {
      state.user = action.payload;
      state.status = action.payload ? 'authenticated' : 'idle';
    },
    logout(state) {
      state.user = null;
      state.status = 'idle';
    },
  },
});

export const { setUser, logout } = authSlice.actions;
export default authSlice.reducer;
