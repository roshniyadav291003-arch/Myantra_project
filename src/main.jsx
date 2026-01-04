import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import React from 'react'
import ReactDOM from "react-dom/client";
import './index.css'
import App from './App.jsx'
import {Store} from "./assets/Redux/Store.jsx"
import { Provider } from 'react-redux';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={Store}>
<App />
    
    </Provider>
  </StrictMode>,
)
