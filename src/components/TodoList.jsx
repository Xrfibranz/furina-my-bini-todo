// ============================================
// TodoList.jsx
// ============================================
// What this does: takes the full list of todos and displays one
//                  TodoItem for each todo in the list.
// Why it exists: separates "looping through the list" from
//                "showing one single item" (that job belongs to TodoItem.jsx).
// How it talks to other components: App.jsx sends down the todos array
//                and some functions as props. TodoList.jsx does not change
//                any data itself, it just passes the props down to each
//                TodoItem.

import TodoItem from './TodoItem.jsx';

function TodoList({ todos, onToggleComplete, onDeleteTodo, onEditTodo }) {
  // If there are no todos, show a friendly message instead of an empty list.
  if (todos.length === 0) {
    return <p className="text-center text-blue-400">No tasks yet. Add one above!</p>;
  }

  return (
    <ul>
      {/* .map() loops through every todo and creates a TodoItem for it */}
      {todos.map((todo) => (
        <TodoItem
          key={todo.id} // React needs a unique "key" for each item in a list
          todo={todo}
          onToggleComplete={onToggleComplete}
          onDeleteTodo={onDeleteTodo}
          onEditTodo={onEditTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;
