// ============================================
// TodoItem.jsx
// ============================================
// What this does: shows ONE single task: its checkbox, its text
//                  (or an input box when editing), and its buttons.
// Why it exists: keeps the code for "one task row" separate from the
//                code that loops through ALL tasks (TodoList.jsx).
// How it talks to other components: TodoItem.jsx NEVER stores the todo
//                data itself. It only receives the todo and some functions
//                as props from TodoList.jsx (which got them from App.jsx).
//                When the user clicks a button, TodoItem.jsx just calls
//                the function it was given. All the real data changes
//                happen in App.jsx.

import { useState } from 'react';

function TodoItem({ todo, onToggleComplete, onDeleteTodo, onEditTodo }) {
  // isEditing decides if we show plain text or an input box.
  const [isEditing, setIsEditing] = useState(false);

  // editedText stores the text while the user is editing it.
  const [editedText, setEditedText] = useState(todo.text);

  // Runs when the user clicks "Save"
  function handleSave() {
    if (editedText.trim() === '') {
      return; // do not save empty text
    }
    onEditTodo(todo.id, editedText); // send the new text up to App.jsx
    setIsEditing(false); // go back to normal view
  }

  return (
    <li className="flex items-center justify-between bg-white border border-blue-100 rounded p-3 mb-2 hover:shadow-md">
      <div className="flex items-center gap-3">
        {/* Checkbox to mark the todo as complete or not complete */}
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggleComplete(todo.id)}
        />

        {/* If we are editing, show an input box. Otherwise, show the text. */}
        {isEditing ? (
          <input
            type="text"
            value={editedText}
            onChange={(event) => setEditedText(event.target.value)}
            className="border border-blue-300 rounded px-2 py-1"
          />
        ) : (
          <span
            className={
              todo.completed
                ? 'line-through text-gray-400' // style for completed todos
                : 'text-blue-900'
            }
          >
            {todo.text}
          </span>
        )}
      </div>

      {/* Buttons on the right side */}
      <div className="flex gap-2">
        {isEditing ? (
          // Show Save button while editing
          <button
            onClick={handleSave}
            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
          >
            Save
          </button>
        ) : (
          // Show Edit button when not editing
          <button
            onClick={() => setIsEditing(true)}
            className="bg-blue-100 text-blue-700 px-3 py-1 rounded hover:bg-blue-200"
          >
            Edit
          </button>
        )}

        {/* Delete button is always visible */}
        <button
          onClick={() => onDeleteTodo(todo.id)}
          className="bg-red-100 text-red-600 px-3 py-1 rounded hover:bg-red-200"
        >
          Delete
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
