import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  items: [
    {
      id: nanoid(),
      title: 'Launch announcement',
      date: '2026-07-14', // format YYYY-MM-DD
      time: '10:00',
      platform: 'Instagram',
    },
    {
      id: nanoid(),
      title: 'Behind the scenes',
      date: '2026-07-16',
      time: '14:30',
      platform: 'Twitter',
    },
  ],
};

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    addPost: (state, action) => {
      state.items.push(action.payload);
    },
    updatePost: (state, action) => {
      const { id, title, time, platform, date } = action.payload;
      const post = state.items.find((p) => p.id === id);
      if (post) {
        post.title = title;
        post.time = time;
        post.platform = platform;
        post.date = date;
      }
    },
    movePost: (state, action) => {
      const { id, newDate } = action.payload;
      const post = state.items.find((p) => p.id === id);
      if (post) {
        post.date = newDate;
      }
    },
    removePost: (state, action) => {
      state.items = state.items.filter((p) => p.id !== action.payload);
    },
  },
});

export const { addPost, updatePost, movePost, removePost } =
  postsSlice.actions;
export default postsSlice.reducer;