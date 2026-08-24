import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import DataStore from './context/DataStore.jsx'

createRoot(document.getElementById('root')).render(
  <DataStore>
    <App/>
  </DataStore>
)
