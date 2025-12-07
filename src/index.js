import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { ShopProvider } from './ShopContex'

const container = document.getElementById('root')
const root = createRoot(container)

root.render(
  <ShopProvider>
    <BrowserRouter future={{ v7_startTransition: true }}>
      <App />
    </BrowserRouter>
  </ShopProvider>
)
