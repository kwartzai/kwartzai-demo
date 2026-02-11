import React, { useState } from 'react'
import LandingPage from './pages/LandingPage'
import RiskManagementApp from './pages/RiskManagementApp'
import ClaimsProcessingApp from './pages/ClaimsProcessingApp'
import CustomerServiceApp from './pages/CustomerServiceApp'
import LendingApp from './pages/LendingApp'

export default function App() {
  const [currentApp, setCurrentApp] = useState('landing')

  const apps = {
    landing: <LandingPage onSelectApp={setCurrentApp} />,
    riskManagement: <RiskManagementApp onBack={() => setCurrentApp('landing')} />,
    claimsProcessing: <ClaimsProcessingApp onBack={() => setCurrentApp('landing')} />,
    customerService: <CustomerServiceApp onBack={() => setCurrentApp('landing')} />,
    lending: <LendingApp onBack={() => setCurrentApp('landing')} />
  }

  return apps[currentApp]
}
