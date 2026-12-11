import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css';
import App from './App.jsx';

const raiz = ReactDOM.createRoot(document.getElementById('root'));

raiz.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
