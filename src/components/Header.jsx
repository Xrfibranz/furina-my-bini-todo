// ============================================
// Header.jsx
// ============================================
// What this does: shows the title and subtitle at the top of the page.
// Why it exists: keeps the "title area" separate from the rest of the app,
//                so App.jsx stays clean and easy to read.
// How it talks to other components: it does NOT need any props.
//                It never changes, so it does not need any data from App.jsx.

function Header() {
  return (
    <div className="text-center mb-6">
      {/* Main title with a crown emoji for the "royal" theme */}
      <h1 className="text-3xl font-bold text-blue-800">
        👑 Furina's Royal Todo List
      </h1>

      {/* Subtitle under the title */}
      <p className="text-blue-500 mt-1">
        Organize today's royal tasks.
      </p>
    </div>
  );
}

export default Header;
