import { createSlice } from '@reduxjs/toolkit';

type ThemeMode = 'light' | 'dark';

const saved = localStorage.getItem('theme') as ThemeMode | null;

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    mode: (saved || 'light') as ThemeMode,
  },
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', state.mode);
    },
    setTheme(state, action) {
      state.mode = action.payload;
      localStorage.setItem('theme', action.payload);
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
