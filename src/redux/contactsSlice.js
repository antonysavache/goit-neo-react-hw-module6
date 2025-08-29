import { createSlice, nanoid } from '@reduxjs/toolkit';

// Начальное состояние для контактов
const initialState = {
  items: [],
};

// Создаем слайс для контактов
const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    addContact: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare(contact) {
        return {
          payload: {
            id: nanoid(),
            name: contact.name,
            number: contact.number,
          },
        };
      },
    },
    deleteContact: (state, action) => {
      const index = state.items.findIndex(contact => contact.id === action.payload);
      if (index !== -1) {
        state.items.splice(index, 1);
      }
    },
  },
});

// Экспортируем экшены
export const { addContact, deleteContact } = contactsSlice.actions;

// Экспортируем редюсер
export default contactsSlice.reducer;

// Селекторы
export const selectContacts = (state) => state.contacts.items;
