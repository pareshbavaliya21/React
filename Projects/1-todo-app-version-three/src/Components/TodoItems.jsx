import TodoItem from "./TodoItem";

function TodoItems({ todoitems, ondeleteclick }) {
  return (
    <div className="items-container">
      {todoitems.map((item) => (
        <TodoItem
          key={item.name}
          tododate={item.duedate}
          todoname={item.name}
          ondeleteclick={ondeleteclick}
        ></TodoItem>
      ))}
    </div>
  );
}
export default TodoItems;
