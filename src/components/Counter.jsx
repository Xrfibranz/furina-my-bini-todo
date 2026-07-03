// ============================================
// Counter.jsx
// ============================================
// What this does: shows how many tasks are still not completed.
// Why it exists: keeps the "counting logic display" separate,
//                so it is easy to find and easy to explain.
// How it talks to other components: App.jsx calculates the number
//                and sends it down as a prop called "remainingCount".
//                Counter.jsx only DISPLAYS the number. It does not calculate it.

function Counter({ remainingCount }) {
  return (
    <p className="text-center text-blue-700 font-semibold mb-4">
      Remaining Tasks: {remainingCount}
    </p>
  );
}

export default Counter;
