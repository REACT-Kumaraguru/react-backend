import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';

// Note: StrictMode is intentionally NOT used. The motion layer (intro,
// word-splitting, GSAP timelines) mutates the DOM imperatively per page
// mount and is not idempotent within a single mount.
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
