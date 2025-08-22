import { MdDelete } from "react-icons/md";
import styles from "./TodoItem.module.css";

function TodoItem({ todoname, tododate, ondeleteclick }) {
  return (
    <div className={styles.todoItem}>
      <div className={styles.row}>
        <div className={styles.name}>{todoname}</div>
        <div className={styles.date}>{tododate}</div>
        <div className={styles.deleteButton}>
          <button
            type="button"
            className={styles.btnDelete}
            onClick={() => ondeleteclick(todoname)}
          >
            <MdDelete className={styles.deleteIcon} />
          </button>
        </div>
      </div>
    </div>
  );
}
export default TodoItem;
