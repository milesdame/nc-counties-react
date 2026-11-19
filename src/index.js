import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import Nav from './client/components/Nav.tsx';
import Map from './client/components/Map.tsx';
import Main from './client/components/Main.tsx'
import CountdownTimer from './CountDownTimer';
import reportWebVitals from './reportWebVitals';
// Import all of Bootstrap's JS
import * as bootstrap from 'bootstrap';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Main />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
