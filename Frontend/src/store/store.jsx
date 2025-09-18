import { configureStore } from '@reduxjs/toolkit'
import chatReducer from "../feature/chatSlice/ChatReducer"


export const store = configureStore({
  reducer: {
    chats:chatReducer
  },
})

