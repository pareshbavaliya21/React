import TodoItem from "./TodoItem";

function TodoItems({ todoitems }) {
  return (
    <div className="items-container">
      {todoitems.map((item) => (
        <TodoItem tododate={item.duedate} todoname={item.name}></TodoItem>
      ))}
    </div>
  );
}
export default TodoItems;
