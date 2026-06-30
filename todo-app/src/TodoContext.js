import { createContext, useReducer } from 'react';

const initialState = {
  todos: [],
};

function todoReducer(state, action) {
  switch (action.type) {
    case 'ADD_TODO': {
      const nextTodo = {
        id: Date.now(),
        text: action.payload.text.trim(),
        completed: false,
      };

      if (!nextTodo.text) {
        return state;
      }

      return {
        ...state,
        todos: [nextTodo, ...state.todos],
      };
    }
    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id
            ? { ...todo, completed: !todo.completed }
            : todo
        ),
      };
    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload.id),
      };
    default:
      return state;
  }
}

export const TodoContext = createContext();

export function TodoProvider({ children }) {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  return (
    <TodoContext.Provider value={{ state, dispatch }}>
      {children}
    </TodoContext.Provider>
  );
}
