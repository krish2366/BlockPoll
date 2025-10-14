import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BlockPollProvider } from './context/BlockPollContext.jsx'

createRoot(document.getElementById('root')).render(
  <BlockPollProvider>
    <App />
  </BlockPollProvider>,
)
