// src/feature/chatSlice/ChatReducer.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const chatSlice = createSlice({
  name: "chats",
  initialState,
  reducers: {
    // Replace the entire chat list
    setChats: (state, action) => {
      return action.payload;
    },

    // Add a new chat at the start of the list
    addChat: (state, action) => {
      state.unshift(action.payload);
    },

    // Update a chat if it exists, otherwise add it
    updateChat: (state, action) => {
      const index = state.findIndex((chat) => chat._id === action.payload.prevChatId);
      if (index !== -1) {
        state[index] = action.payload.chat;
      } else {
        state.unshift(action.payload.chat);
      }
    },

    // Remove chat by ID
    removeChat: (state, action) => {
      return state.filter((chat) => chat._id !== action.payload);
    },
  },
});

export const { setChats, addChat, updateChat, removeChat } = chatSlice.actions;

export default chatSlice.reducer;
