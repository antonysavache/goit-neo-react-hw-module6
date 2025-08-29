import { createSlice } from '@reduxjs/toolkit';

// Начальное состояние для фильтров
const initialState = {
  name: '',
};

// Создаем слайс для фильтров
const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    changeFilter: (state, action) => {
      state.name = action.payload;
    },
  },
});

// Экспортируем экшены
export const { changeFilter } = filtersSlice.actions;

// Экспортируем редюсер
export default filtersSlice.reducer;

// Селекторы
export const selectNameFilter = (state) => state.filters.name;

// Мемоизированный селектор для фильтрованных контактов
export const selectFilteredContacts = (state) => {
  const contacts = state.contacts.items;
  const filter = state.filters.name.toLowerCase();
  
  if (!filter) {
    return contacts;
  }
  
  return contacts.filter(contact =>
    contact.name.toLowerCase().includes(filter) ||
    contact.number.includes(filter)
  );
};
