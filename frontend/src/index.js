import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';  // Load default styles first
import './App.css';  // Load App.css after index.css so it takes priority
import App from './App';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

reportWebVitals();
