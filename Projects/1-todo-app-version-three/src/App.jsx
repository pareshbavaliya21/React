import { useState } from "react";
import "./App.css";
import AddName from "./Components/AddName";
import AddTodo from "./Components/AddTodo";
import TodoItems from "./Components/TodoItems";
import WelcomeMesage from "./Components/WelcomeMesage";

function App() {
  const [todoitem, settodoitem] = useState([]);

  const handlenewitem = (itemname, itemduedate) => {
    console.log(`New item added ${itemname} date ${itemduedate}`);
    const newTodoItem = [...todoitem, { name: itemname, duedate: itemduedate }];
    settodoitem(newTodoItem);
  };

  const handledeleteitem = (todoitemname) => {
    const newtodoitem = todoitem.filter((item) => item.name !== todoitemname);
    settodoitem(newtodoitem);
  };
  return (
    <center className="todo-container">
      <AddName></AddName>
      <AddTodo onNewItem={handlenewitem}></AddTodo>
      {todoitem.length === 0 && <WelcomeMesage></WelcomeMesage>}
      <TodoItems
        todoitems={todoitem}
        ondeleteclick={handledeleteitem}
      ></TodoItems>
    </center>
  );
}

export default App;
