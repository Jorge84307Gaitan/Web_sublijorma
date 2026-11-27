import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';
import App from './App.jsx';
import 'antd/dist/reset.css';


import './styles/globals.css';
import'./styles/reset.css';
import'./styles/variables.css';
import './styles/layout.css';
import './components/storefront/ProductCard.css';
import './pages/storefront/Home/home.css';



ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
