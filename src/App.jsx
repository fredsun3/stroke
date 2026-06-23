import { useState } from 'react'
import './App.css'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import HomePage from './components/HomePage.jsx'
import HypertensionPage from './components/HypertensionPage.jsx'
import StrokePage from './components/StrokePage.jsx'
import AneurysmPage from './components/AneurysmPage.jsx'
import PreventionPage from './components/PreventionPage.jsx'
import EmergencyPage from './components/EmergencyPage.jsx'

function App() {
  const [page, setPage] = useState('home')

  const renderPage = () => {
    switch (page) {
      case 'hypertension': return <HypertensionPage onNavigate={setPage} />
      case 'stroke': return <StrokePage onNavigate={setPage} />
      case 'aneurysm': return <AneurysmPage onNavigate={setPage} />
      case 'prevention': return <PreventionPage onNavigate={setPage} />
      case 'emergency': return <EmergencyPage onNavigate={setPage} />
      default: return <HomePage onNavigate={setPage} />
    }
  }

  return (
    <div className="app">
      <Header currentPage={page} onNavigate={setPage} />
      <main className="main-content">{renderPage()}</main>
      <Footer />
    </div>
  )
}

export default App
