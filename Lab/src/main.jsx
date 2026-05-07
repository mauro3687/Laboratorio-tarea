import { render } from 'preact'
import { BrowserRouter } from 'react-router-dom'
import { App } from './app.jsx'
import { NavigationBar } from './components/NavigationBar.jsx'
import { Footer } from './components/Footer.jsx'
import './index.css'

render(
  <BrowserRouter>
    <div class="app-wrapper">
      <header class="app-header">
        <div class="header-brand">
          <span class="header-tag">LABORATORIO 1</span>
          <h1 class="app-title">Primer Parcial</h1>
        </div>
        <NavigationBar />
      </header>
      <main class="app-main">
        <App />
      </main>
      <Footer />
    </div>
  </BrowserRouter>,
  document.getElementById('app')
)
