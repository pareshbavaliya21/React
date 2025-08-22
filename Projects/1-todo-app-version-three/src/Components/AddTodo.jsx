import { useState } from "react";
import { IoIosAddCircle } from "react-icons/io";
import styles from "./AddTodo.module.css";

function AddTodo({ onNewItem }) {
  const [todoName, setTodoName] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handleNameChange = (event) => {
    setTodoName(event.target.value);
  };

  const handleDateChange = (event) => {
    setDueDate(event.target.value);
  };

  const handleButtonClick = () => {
    if (!todoName || !dueDate) {
      alert("Please fill in both fields before adding a Todo!");
      return;
    }
    onNewItem(todoName, dueDate);
    setTodoName("");
    setDueDate("");
  };

  return (
    <div className={styles.todoContainer}>
      <div className={styles.row}>
        <input
          type="text"
          value={todoName}
          placeholder="📝 Enter Todo here"
          onChange={handleNameChange}
          className={styles.input}
        />
        <input
          type="date"
          value={dueDate}
          onChange={handleDateChange}
          className={styles.dateInput}
        />
        <button
          type="button"
          className={styles.addButton}
          onClick={handleButtonClick}
        >
          <IoIosAddCircle className={styles.addIcon} />
          Add Todo
        </button>
      </div>
    </div>
  );
}

export default AddTodo;
