import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addContact, selectContacts } from '../../redux/contactsSlice';
import styles from './ContactForm.module.css';

const ContactForm = () => {
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');
  
  const dispatch = useDispatch();
  const contacts = useSelector(selectContacts);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Проверяем, существует ли уже контакт с таким именем
    const existingContact = contacts.find(
      contact => contact.name.toLowerCase() === name.toLowerCase()
    );
    
    if (existingContact) {
      alert(`${name} is already in contacts.`);
      return;
    }
    
    // Проверяем, существует ли уже контакт с таким номером
    const existingNumber = contacts.find(
      contact => contact.number === number
    );
    
    if (existingNumber) {
      alert(`${number} is already in contacts.`);
      return;
    }
    
    // Добавляем новый контакт
    dispatch(addContact({ name: name.trim(), number: number.trim() }));
    
    // Очищаем форму
    setName('');
    setNumber('');
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor="name" className={styles.label}>
          Name
        </label>
        <input
          type="text"
          name="name"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          pattern="^[a-zA-Zа-яА-Я]+(([' \-][a-zA-Zа-яА-Я ])?[a-zA-Zа-яА-Я]*)*$"
          title="Name may contain only letters, apostrophe, dash and spaces. For example Adrian, Jacob Mercer, Charles de Batz de Castelmore d'Artagnan"
          required
          className={styles.input}
          placeholder="Enter contact name"
        />
      </div>
      
      <div className={styles.field}>
        <label htmlFor="number" className={styles.label}>
          Number
        </label>
        <input
          type="tel"
          name="number"
          id="number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          pattern="\+?\d{1,4}?[ .\-\s]?\(?\d{1,3}?\)?[ .\-\s]?\d{1,4}[ .\-\s]?\d{1,4}[ .\-\s]?\d{1,9}"
          title="Phone number must be digits and can contain spaces, dashes, parentheses and can start with +"
          required
          className={styles.input}
          placeholder="Enter phone number"
        />
      </div>
      
      <button type="submit" className={styles.button}>
        Add contact
      </button>
    </form>
  );
};

export default ContactForm;
