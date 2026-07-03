// This file is the starting point of the whole app.
// It tells React: "put my App component inside the HTML page."

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css' // Load Tailwind CSS styles

// Find the <div id="root"></div> in index.html
// and render our App component inside it.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
