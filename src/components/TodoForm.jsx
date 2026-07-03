// ============================================
// TodoForm.jsx
// ============================================
// What this does: shows a text input and an "Add" button,
//                  so the user can type a new task and add it.
// Why it exists: keeps the "adding a task" code separate from
//                the "showing all tasks" code (TodoList.jsx).
// How it talks to other components: App.jsx passes down a function
//                called "onAddTodo" as a prop. When the user clicks Add,
//                TodoForm.jsx calls that function and sends the new text
//                back up to App.jsx. TodoForm.jsx does NOT store the todo
//                list itself, it only stores the text the user is typing.

import { useState } from 'react';

function TodoForm({ onAddTodo }) {
  // This state only stores what the user is currently typing.
  const [inputText, setInputText] = useState('');

  // This function runs when the form is submitted (Add button clicked).
  function handleSubmit(event) {
    event.preventDefault(); // Stop the page from refreshing

    // Do not add empty todos
    if (inputText.trim() === '') {
      return;
    }

    // Send the new todo text up to App.jsx
    onAddTodo(inputText);

    // Clear the input box after adding
    setInputText('');
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      {/* Text input for typing a new task */}
      <input
        type="text"
        value={inputText}
        onChange={(event) => setInputText(event.target.value)}
        placeholder="Add a new royal task..."
        className="flex-1 border border-blue-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      {/* Button that submits the form */}
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Add
      </button>
    </form>
  );
}

export default TodoForm;
