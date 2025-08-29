import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import contactsReducer from './contactsSlice';
import filtersReducer from './filtersSlice';

// Конфигурация для persist (сохранение в localStorage)
const contactsPersistConfig = {
  key: 'contacts',
  storage,
  whitelist: ['items'], // Сохраняем только items
};

// Применяем persist к редюсеру контактов
const persistedContactsReducer = persistReducer(contactsPersistConfig, contactsReducer);

// Создаем store
export const store = configureStore({
  reducer: {
    contacts: persistedContactsReducer,
    filters: filtersReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

// Создаем persistor
export const persistor = persistStore(store);
