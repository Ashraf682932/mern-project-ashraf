import { combineReducers, configureStore } from '@reduxjs/toolkit'
import authSlice  from './authSlice'
import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage' // defaults to localStorage for web
 import cartSlice from './slices/cartSlice'
 import cartHistorySlice from './slices/cartHistoryslice'

const rootReducer = combineReducers({
    auth: authSlice,
    cart: cartSlice,
    cartHistory: cartHistorySlice
})
 
const persistConfig = {
  key: 'root',
  storage,
}
 
const persistedReducer = persistReducer(persistConfig, rootReducer)

// store 
export const store = configureStore({
  reducer: persistedReducer,
   middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
})

export let persistor = persistStore(store)