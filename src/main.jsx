import React from 'react'
import ReactDOM from 'react-dom/client'
import '@fontsource-variable/plus-jakarta-sans'
import '@fontsource/instrument-serif/400.css'
import './index.css'
import App from './App.jsx'

const Agentation = import.meta.env.DEV
  ? React.lazy(() => import('agentation').then(({ Agentation }) => ({ default: Agentation })))
  : null

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    {Agentation && (
      <React.Suspense fallback={null}>
        <Agentation />
      </React.Suspense>
    )}
  </React.StrictMode>,
)
