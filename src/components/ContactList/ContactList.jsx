import React from 'react';
import { useSelector } from 'react-redux';
import { selectFilteredContacts } from '../../redux/filtersSlice';
import Contact from '../Contact/Contact';
import styles from './ContactList.module.css';

const ContactList = () => {
  const filteredContacts = useSelector(selectFilteredContacts);

  if (filteredContacts.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p>No contacts found.</p>
      </div>
    );
  }

  return (
    <ul className={styles.contactList}>
      {filteredContacts.map(contact => (
        <Contact
          key={contact.id}
          id={contact.id}
          name={contact.name}
          number={contact.number}
        />
      ))}
    </ul>
  );
};

export default ContactList;
