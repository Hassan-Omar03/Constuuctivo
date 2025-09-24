import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App'          // ← Home page
import About from './About'      // ← New About page
import Services from './Services'
import RecentProjects from './RecentProjects'
import OurClients from './OurClients'
import Contact from './Contact'


ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/recentprojects" element={<RecentProjects />} />
        <Route path="/clients" element={<OurClients />} />
         <Route path="/contact" element={<Contact />} />



      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
