import { useContext } from 'react';
import { TodoContext } from './TodoContext';

export default function TodoList() {
  const {
    state: { todos },
    dispatch,
  } = useContext(TodoContext);
//code
  if (todos.length === 0) {
    return <p className="Todo-empty">No todos yet. Add one above.</p>;
  }

  return (
    <section className="Todo-listSection">
      <ul className="Todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className="Todo-item">
            <label className="Todo-itemLabel">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => dispatch({ type: 'TOGGLE_TODO', payload: { id: todo.id } })}
              />
              <span className={todo.completed ? 'Todo-text completed' : 'Todo-text'}>
                {todo.text}
              </span>
            </label>
            {/*code*/}
            <button
              className="Todo-deleteButton"
              type="button"
              onClick={() => dispatch({ type: 'DELETE_TODO', payload: { id: todo.id } })}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
