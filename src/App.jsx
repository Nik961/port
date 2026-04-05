import { Routes, Route } from 'react-router-dom'
import CursorHalo from './components/CursorHalo'
import HomePage from './pages/HomePage'
import VeraPage from './pages/VeraPage'
import OnboardingPage from './pages/OnboardingPage'
import SupportAutomationPage from './pages/SupportAutomationPage'
import AdsPage from './pages/AdsPage'

function App() {
  return (
    <>
      <CursorHalo />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/vera" element={<VeraPage />} />
        <Route path="/diy-onboarding" element={<OnboardingPage />} />
        <Route path="/support-automation" element={<SupportAutomationPage />} />
        <Route path="/ads-diy" element={<AdsPage />} />
      </Routes>
    </>
  )
}

export default App
