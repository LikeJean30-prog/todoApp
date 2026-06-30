import { useContext, useState } from 'react';
import { TodoContext } from './TodoContext';

export default function TodoInput() {
  const { dispatch } = useContext(TodoContext);
  const [text, setText] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    dispatch({ type: 'ADD_TODO', payload: { text } });
    setText('');
  };

  return (
    <form className="Todo-form" onSubmit={handleSubmit}>
      <input
        className="Todo-input"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Add a new todo"
        aria-label="New todo"
      />
      <button className="Todo-addButton" type="submit">
        Add
      </button>
    </form>
  );
}
