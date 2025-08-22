import "./App.css";
import AddName from "./Components/AddName";
import AddTodo from "./Components/AddTodo";
import TodoItems from "./Components/TodoItems";

function App() {
  const todoitems = [
    {
      name: "Buy Milk",
      duedate: "4/10/2024",
    },
    { name: "Go to collage", duedate: "4/10/2024" },
    { name: "Go to Market", duedate: "4/10/2024" },
  ];
  return (
    <center className="todo-container">
      <AddName></AddName>
      <AddTodo></AddTodo>
      <TodoItems todoitems={todoitems}></TodoItems>
    </center>
  );
}

export default App;
