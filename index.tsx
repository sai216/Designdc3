import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import tailwindConfig from './tailwind.config';
import './assets/css/globals.css';

if ((window as any).tailwind) {
  (window as any).tailwind.config = tailwindConfig;
}

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error("Could not find root element to mount to");

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
