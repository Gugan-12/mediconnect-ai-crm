import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { InteractionProvider } from "./context/InteractionContext";

import './assets/styles/global.css'

ReactDOM.createRoot(document.getElementById('root')).render(
    <InteractionProvider>

    <App />

</InteractionProvider>
)