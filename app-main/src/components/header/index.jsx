/* eslint-disable react/prop-types */
import todo from '../../assets/todo.svg'
import { AiOutlinePlusCircle } from "react-icons/ai";
import styles from './header.module.css';
import { useState } from 'react';

export function Header({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState(""); // start as empty
 
  // 👈 NEW state

  function handleSubmit(event) {
    event.preventDefault();
    if (title === '') {
      return null;
    } else {
      onAddTask(title, priority); // 👈 pass both title + priority
      setTitle('');
      setPriority('Medium'); // reset after submit
    }
  }

  function onChangeTitle(event) {
    setTitle(event.target.value);
  }

  return (
    <header className={styles.header}>
      <img src={todo} alt="" />

      <form onSubmit={handleSubmit} className={styles.newTaskForm}>
        <input
          type="text"
          placeholder="Add a New Task"
          value={title}
          onChange={onChangeTitle}
        />

        {/* 👇 Priority dropdown */}
        <select
  value={priority}
  onChange={(e) => setPriority(e.target.value)}
  className={styles.prioritySelect}
>
  <option value="" disabled hidden>Priority</option>   {/* 👈 placeholder */}
  <option value="High">High</option>
  <option value="Medium">Medium</option>
  <option value="Low">Low</option>
</select>


        <button>
          Create
          <AiOutlinePlusCircle size={22} />
        </button>
      </form>
    </header>
  );
}
