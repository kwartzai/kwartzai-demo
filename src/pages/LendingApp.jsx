import React, { useState } from 'react'
import { ArrowLeft, TrendingUp, BarChart3, AlertCircle, CheckCircle, DollarSign, Zap, MapPin } from 'lucide-react'

export default function LendingApp({ onBack }) {
  const [selectedApplication, setSelectedApplication] = useState(null)

  const loanApplications = [
    {
      id: 'LOAN-2024-001',
      applicant: 'Carlos Reyes',
      type: 'Auto Loan',
      amount: '₱35,000',
      term: '60 months',
      status: 'approved',
      creditScore: 742,
      riskLevel: 'Low',
      interestRate: '5.2%',
      data: {
        telemetry: 'Connected vehicle - 3.2K miles/month avg',
        creditHealth: 'Excellent payment history',
        income: 'Verified monthly income: ₱8,500',
        employment: 'Stable employment - 8 years',
        priorLoans: 'Successfully paid 2 auto loans'
      }
    },
    {
      id: 'LOAN-2024-002',
      applicant: 'Ana Gonzalez',
      type: 'Personal Loan',
      amount: '₱15,000',
      term: '36 months',
      status: 'processing',
      creditScore: 685,
      riskLevel: 'Medium',
      interestRate: '8.5%',
      data: {
        telemetry: 'N/A',
        creditHealth: 'Good profile with recent inquiry',
        income: 'Self-employed - avg ₱6,200/month',
        employment: 'Freelance consultant',
        priorLoans: 'One outstanding credit card - ₱3.5K balance'
      }
    },
    {
      id: 'LOAN-2024-003',
      applicant: 'Roberto Santos',
      type: 'Business Loan',
      amount: '₱250,000',
      term: '84 months',
      status: 'approved',
      creditScore: 758,
      riskLevel: 'Low',
      interestRate: '6.8%',
      data: {
        telemetry: 'Business fleet: 8 vehicles tracked',
        creditHealth: 'Excellent business credit',
        income: 'Annual revenue: ₱1.2M (verified)',
        employment: 'Business owner - 12 years',
        priorLoans: 'Successfully managed ₱500K business line'
      }
    },
    {
      id: 'LOAN-2024-004',
      applicant: 'Maria Flores',
      type: 'Home Equity Loan',
      amount: '₱120,000',
      term: '120 months',
      status: 'flagged',
      creditScore: 618,
      riskLevel: 'High',
      interestRate: '10.2%',
      data: {
        telemetry: 'Property location high risk area',
        creditHealth: 'Recent missed payments - recovered',
        income: 'Household income: ₱4,800/month',
        employment: 'Multiple part-time jobs',
        priorLoans: 'Two outstanding loans - higher DTI ratio'
      }
    }
  ]

  const getRiskColor = (risk) => {
    switch(risk) {
      case 'Low': return 'text-green-400 bg-green-400/10'
      case 'Medium': return 'text-yellow-400 bg-yellow-400/10'
      case 'High': return 'text-red-400 bg-red-400/10'
      default: return 'text-slate-400 bg-slate-400/10'
    }
  }

  const getStatusColor = (status) => {
    switch(status) {
      case 'approved': return 'text-green-400 bg-green-400/10'
      case 'processing': return 'text-blue-400 bg-blue-400/10'
      case 'flagged': return 'text-red-400 bg-red-400/10'
      default: return 'text-slate-400 bg-slate-400/10'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Header */}
      <div className="border-b border-slate-700/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-slate-700/50 rounded-lg transition"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold">Lending & Coverage</h1>
              <p className="text-sm text-slate-400">Smart lending with real-time risk assessment</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="glass-effect rounded-lg p-6 border border-slate-700/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Total Loans</p>
                <p className="text-2xl font-bold mt-1">487</p>
              </div>
              <DollarSign className="w-8 h-8 text-cyan-400" />
            </div>
          </div>
          <div className="glass-effect rounded-lg p-6 border border-slate-700/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Portfolio Value</p>
                <p className="text-2xl font-bold mt-1">$47.3M</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-400" />
            </div>
          </div>
          <div className="glass-effect rounded-lg p-6 border border-slate-700/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Default Rate</p>
                <p className="text-2xl font-bold mt-1">1.2%</p>
              </div>
              <BarChart3 className="w-8 h-8 text-blue-400" />
            </div>
          </div>
          <div className="glass-effect rounded-lg p-6 border border-slate-700/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Avg Approval Time</p>
                <p className="text-2xl font-bold mt-1">3.5 hrs</p>
              </div>
              <Zap className="w-8 h-8 text-cyan-400" />
            </div>
          </div>
        </div>

        {/* Applications List */}
        <div className="glass-effect rounded-lg border border-slate-700/50">
          <div className="p-6 border-b border-slate-700/50">
            <h2 className="text-xl font-semibold">Loan Applications</h2>
            <p className="text-slate-400 text-sm mt-1">MCP-powered real-time risk assessment with usage-based pricing</p>
          </div>

          <div className="divide-y divide-slate-700/50">
            {loanApplications.map((app) => (
              <div
                key={app.id}
                className={`p-6 hover:bg-slate-700/20 cursor-pointer transition ${
                  selectedApplication?.id === app.id ? 'bg-slate-700/30' : ''
                }`}
                onClick={() => setSelectedApplication(selectedApplication?.id === app.id ? null : app)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-semibold text-lg">{app.applicant}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(app.status)}`}>
                        {app.status.toUpperCase()}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm text-slate-400">
                      <div>
                        <p className="text-xs text-slate-500">Type</p>
                        <p className="font-medium text-white">{app.type}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Amount</p>
                        <p className="font-medium text-cyan-400">{app.amount}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Term</p>
                        <p className="font-medium text-white">{app.term}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Credit Score</p>
                        <p className="font-medium text-white">{app.creditScore}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Rate</p>
                        <p className="font-medium text-green-400">{app.interestRate}</p>
                      </div>
                    </div>
                  </div>
                  <div className="ml-4 text-right">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getRiskColor(app.riskLevel)}`}>
                      {app.riskLevel} RISK
                    </span>
                  </div>
                </div>

                {selectedApplication?.id === app.id && (
                  <div className="mt-4 pt-4 border-t border-slate-700/50">
                    <h4 className="font-semibold text-cyan-400 mb-4">MCP Real-Time Data Integration:</h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-slate-800/50 rounded p-4 text-sm">
                        <p className="font-semibold mb-3 flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-400" />
                          <span>Vehicle Telematics</span>
                        </p>
                        <p className="text-slate-300">{app.data.telemetry}</p>
                      </div>

                      <div className="bg-slate-800/50 rounded p-4 text-sm">
                        <p className="font-semibold mb-3 flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-400" />
                          <span>Credit Assessment</span>
                        </p>
                        <p className="text-slate-300">{app.data.creditHealth}</p>
                      </div>

                      <div className="bg-slate-800/50 rounded p-4 text-sm">
                        <p className="font-semibold mb-3 flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-400" />
                          <span>Income Verification</span>
                        </p>
                        <p className="text-slate-300">{app.data.income}</p>
                      </div>

                      <div className="bg-slate-800/50 rounded p-4 text-sm">
                        <p className="font-semibold mb-3 flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-400" />
                          <span>Employment Status</span>
                        </p>
                        <p className="text-slate-300">{app.data.employment}</p>
                      </div>
                    </div>

                    <div className="bg-slate-800/30 rounded p-4 text-sm mb-4">
                      <p className="font-semibold text-cyan-400 mb-2">MCP Integration Benefits:</p>
                      <ul className="space-y-2 text-slate-300">
                        <li className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                          <span>Real-time access to vehicle telematics via MCP server</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                          <span>Usage-based pricing calculated instantly</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                          <span>Cross-referenced credit and employment data</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                          <span>Personalized interest rates based on risk profile</span>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <p className="text-xs text-slate-400 mb-2">Previous Loans:</p>
                      <p className="text-slate-300">{app.data.priorLoans}</p>
                    </div>

                    <div className="mt-4 flex space-x-3">
                      <button className={`font-semibold px-4 py-2 rounded transition ${
                        app.status === 'flagged'
                          ? 'bg-yellow-500 hover:bg-yellow-600'
                          : 'bg-green-500 hover:bg-green-600'
                      }`}>
                        {app.status === 'flagged' ? 'Review Manually' : 'Process Loan'}
                      </button>
                      <button className="font-semibold px-4 py-2 rounded bg-slate-700 hover:bg-slate-600 transition">
                        View Full Report
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Use Cases */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass-effect rounded-lg p-6 border border-slate-700/50">
            <Zap className="w-8 h-8 text-cyan-400 mb-3" />
            <h3 className="font-semibold mb-2">Usage-Based Pricing</h3>
            <p className="text-slate-400 text-sm">Real-time data from vehicle telematics enables dynamic pricing based on actual usage patterns</p>
          </div>
          <div className="glass-effect rounded-lg p-6 border border-slate-700/50">
            <AlertCircle className="w-8 h-8 text-yellow-400 mb-3" />
            <h3 className="font-semibold mb-2">Just-in-Time Coverage</h3>
            <p className="text-slate-400 text-sm">Adjust coverage limits instantly based on credit health and current driving patterns</p>
          </div>
          <div className="glass-effect rounded-lg p-6 border border-slate-700/50">
            <TrendingUp className="w-8 h-8 text-green-400 mb-3" />
            <h3 className="font-semibold mb-2">Faster Approvals</h3>
            <p className="text-slate-400 text-sm">MCP eliminates manual verification delays - decisions in hours not days</p>
          </div>
        </div>
      </div>
    </div>
  )
}
