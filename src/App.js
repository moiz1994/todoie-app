import Header from "./components/Header";
import TodoItem from "./components/TodoItem";
import Button from "./components/Button";
import "./style.css";

const App = () => {
  const todoItems = ["Eat", "Sleep", "Workout", "Do Laundry", "Feed the pet"];

  return (
    <div className="todo-container">
      <Header title="Todoie App" />
      {todoItems.map((item, index) => (
        <TodoItem key={index} text={item} />
      ))}
      <Button text="Add Todo" />
    </div>
  );
};

export default App;
