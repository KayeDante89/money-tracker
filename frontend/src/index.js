import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import CollectionDetail from './CollectionDetail';
import SpendingsIndex from './SpendingsIndex';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PoolDetail from './PoolDetail';
import * as serviceWorkerRegistration from './serviceWorkerRegistration';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/collections/:id" element={<CollectionDetail />} />
        <Route path="/spendings" element={<SpendingsIndex />} />
        <Route path="/pools/:id" element={<PoolDetail />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

serviceWorkerRegistration.register();

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
