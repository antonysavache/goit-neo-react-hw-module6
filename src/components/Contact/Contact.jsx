import React from 'react';
import { useDispatch } from 'react-redux';
import { deleteContact } from '../../redux/contactsSlice';
import styles from './Contact.module.css';

const Contact = ({ id, name, number }) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      dispatch(deleteContact(id));
    }
  };

  return (
    <li className={styles.contactItem}>
      <div className={styles.contactInfo}>
        <span className={styles.contactName}>{name}</span>
        <span className={styles.contactNumber}>{number}</span>
      </div>
      <button 
        type="button" 
        onClick={handleDelete}
        className={styles.deleteButton}
        aria-label={`Delete ${name}`}
      >
        Delete
      </button>
    </li>
  );
};

export default Contact;
