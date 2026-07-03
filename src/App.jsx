// ============================================
// App.jsx
// ============================================
// What this does: this is the "boss" component. It stores the todo
//                  list in state, and gives (passes) that data down
//                  to the smaller components as props.
// Why it exists: in React, it is good practice to keep the state
//                in ONE place (here) and let the child components
//                just display it. This makes the app easy to understand.
// How it talks to other components: App.jsx sends props DOWN to
//                Header, Counter, TodoForm, and TodoList. When something
//                needs to change (add, edit, delete, complete), the child
//                component calls a function that App.jsx gave it, and
//                App.jsx updates the state here.

import { useState, useEffect } from 'react';
import Header from './components/Header.jsx';
import Counter from './components/Counter.jsx';
import TodoForm from './components/TodoForm.jsx';
import TodoList from './components/TodoList.jsx';

// This is the starting data, shown the first time the app opens.
const startingTodos = [
  { id: 1, text: 'Protect Furina', completed: false },
  { id: 2, text: 'Study React', completed: false },
  { id: 3, text: 'Visit Fontaine', completed: true },
];

function App() {
  // This state holds the ENTIRE list of todos.
  // Every component that needs todo data gets it from here.
  const [todos, setTodos] = useState(startingTodos);

  // Count how many todos are NOT completed yet.
  const remainingCount = todos.filter((todo) => !todo.completed).length;

  // useEffect runs after every render, whenever "todos" changes.
  // Here we use it to update the browser tab title.
  useEffect(() => {
    document.title = `Remaining Tasks: ${remainingCount}`;
  }, [remainingCount]);

  // Adds a brand new todo to the list.
  function handleAddTodo(text) {
    const newTodo = {
      id: Date.now(), // Date.now() gives a unique number, good enough for a class project
      text: text,
      completed: false,
    };
    setTodos([...todos, newTodo]); // add the new todo to the end of the array
  }

  // Flips a todo between completed and not completed.
  function handleToggleComplete(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  // Removes a todo from the list.
  function handleDeleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  // Updates the text of an existing todo.
  function handleEditTodo(id, newText) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  }

  return (
    // Simple blue and white gradient background, full screen height
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center p-4 relative overflow-hidden">

      {/* ---------- Decorative sakura flowers on the left side ---------- */}
      {/* These are just for cute decoration. pointer-events-none means
          they cannot be clicked, and they never affect the todo logic. */}
      <div className="hidden md:block absolute left-4 top-10 pointer-events-none select-none">
        <SakuraFlower className="w-16 h-16 text-pink-300" />
      </div>
      <div className="hidden md:block absolute left-16 top-40 pointer-events-none select-none">
        <SakuraFlower className="w-10 h-10 text-pink-200" />
      </div>
      <div className="hidden md:block absolute left-2 bottom-24 pointer-events-none select-none">
        <SakuraFlower className="w-12 h-12 text-pink-200" />
      </div>

      {/* ---------- Decorative sakura flowers on the right side ---------- */}
      <div className="hidden md:block absolute right-6 top-16 pointer-events-none select-none">
        <SakuraFlower className="w-12 h-12 text-pink-200" />
      </div>
      <div className="hidden md:block absolute right-12 bottom-16 pointer-events-none select-none">
        <SakuraFlower className="w-16 h-16 text-pink-300" />
      </div>

      {/* ---------- The main todo card ---------- */}
      <div className="bg-white shadow rounded-lg p-6 w-full max-w-md relative z-10">
        <Header />
        <Counter remainingCount={remainingCount} />
        <TodoForm onAddTodo={handleAddTodo} />
        <TodoList
          todos={todos}
          onToggleComplete={handleToggleComplete}
          onDeleteTodo={handleDeleteTodo}
          onEditTodo={handleEditTodo}
        />
      </div>
    </div>
  );
}

// A small, simple sakura (cherry blossom) flower drawn with plain SVG shapes.
// It is kept in this same file since it is only decoration, not app logic,
// so beginners do not need to jump to another file to find it.
function SakuraFlower({ className }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="currentColor">
      {/* Five simple petal shapes arranged in a circle */}
      <g>
        <ellipse cx="50" cy="25" rx="14" ry="20" />
        <ellipse cx="50" cy="25" rx="14" ry="20" transform="rotate(72 50 50)" />
        <ellipse cx="50" cy="25" rx="14" ry="20" transform="rotate(144 50 50)" />
        <ellipse cx="50" cy="25" rx="14" ry="20" transform="rotate(216 50 50)" />
        <ellipse cx="50" cy="25" rx="14" ry="20" transform="rotate(288 50 50)" />
      </g>
      {/* Small circle in the center of the flower */}
      <circle cx="50" cy="50" r="8" className="text-pink-400" fill="currentColor" />
    </svg>
  );
}

export default App;
