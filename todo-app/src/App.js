import './App.css';
import TodoInput from './TodoInput';
import TodoList from './TodoList';

export default function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Todo App</h1>
      </header>

      <main className="Todo-main">
        <TodoInput />
        <TodoList />
      </main>
    </div>
  );
} 
