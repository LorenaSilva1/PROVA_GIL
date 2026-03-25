import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { AgeProvider } from './contexts/agecontext.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AgeProvider>
      <App />
    </AgeProvider>
  </React.StrictMode>,
)