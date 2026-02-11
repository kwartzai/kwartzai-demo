import React, { useState } from 'react'
import { ArrowLeft, FileCheck, AlertTriangle, Clock, CheckCircle, DollarSign, Zap } from 'lucide-react'

export default function ClaimsProcessingApp({ onBack }) {
  const [selectedClaim, setSelectedClaim] = useState(null)

  const claims = [
    {
      id: 'CLM-2024-001',
      type: 'Auto Insurance',
      claimant: 'Maria Santos',
      amount: '₱8,500',
      status: 'processing',
      submittedDate: '2024-02-10',
      processingTime: '2 hours',
      documents: ['Medical Records', 'Police Report', 'Repair Estimate', 'Photos'],
      fraudScore: 'Low (12%)',
      details: 'Vehicle collision claim. MCP integrated medical records, repair estimates, and photos for instant fraud detection.'
    },
    {
      id: 'CLM-2024-002',
      type: 'Health Insurance',
      claimant: 'Juan Dela Cruz',
      amount: '₱3,200',
      status: 'approved',
      submittedDate: '2024-02-09',
      processingTime: '45 minutes',
      documents: ['Hospital Records', 'Lab Results', 'Prescription', 'Doctor Notes'],
      fraudScore: 'Very Low (3%)',
      details: 'Hospitalization claim. AI analyzed medical history and treatment codes - approved within 45 minutes.'
    },
    {
      id: 'CLM-2024-003',
      type: 'Property Insurance',
      claimant: 'Rosa Martinez',
      amount: '₱45,000',
      status: 'flagged',
      submittedDate: '2024-02-08',
      processingTime: 'Under review',
      documents: ['Photos', 'Previous Claims', 'Property Records', 'Contractor Estimate'],
      fraudScore: 'Medium (58%)',
      details: 'House damage claim. MCP flagged inconsistencies with previous claims filed in same area.'
    },
    {
      id: 'CLM-2024-004',
      type: 'Disability Insurance',
      claimant: 'Rafael Gonzales',
      amount: '₱2,100',
      status: 'approved',
      submittedDate: '2024-02-07',
      processingTime: '3 hours',
      documents: ['Medical Exam', 'Employment Records', 'Prior History'],
      fraudScore: 'Very Low (5%)',
      details: 'Disability benefit claim. Cross-referenced with employment records and medical history.'
    }
  ]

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
              <h1 className="text-2xl font-bold">Claims Processing</h1>
              <p className="text-sm text-slate-400">AI-powered claim intake and fraud detection</p>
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
                <p className="text-slate-400 text-sm">Claims Processed</p>
                <p className="text-2xl font-bold mt-1">1,247</p>
              </div>
              <FileCheck className="w-8 h-8 text-blue-400" />
            </div>
          </div>
          <div className="glass-effect rounded-lg p-6 border border-slate-700/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Avg Processing Time</p>
                <p className="text-2xl font-bold mt-1 text-green-400">2.3 hrs</p>
              </div>
              <Zap className="w-8 h-8 text-green-400" />
            </div>
          </div>
          <div className="glass-effect rounded-lg p-6 border border-slate-700/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Fraud Detected</p>
                <p className="text-2xl font-bold mt-1 text-red-400">43</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-400" />
            </div>
          </div>
          <div className="glass-effect rounded-lg p-6 border border-slate-700/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Total Value</p>
                <p className="text-2xl font-bold mt-1 text-cyan-400">$8.2M</p>
              </div>
              <DollarSign className="w-8 h-8 text-cyan-400" />
            </div>
          </div>
        </div>

        {/* Claims List */}
        <div className="glass-effect rounded-lg border border-slate-700/50">
          <div className="p-6 border-b border-slate-700/50">
            <h2 className="text-xl font-semibold">Active Claims</h2>
            <p className="text-slate-400 text-sm mt-1">Click any claim to see MCP integration details</p>
          </div>

          <div className="divide-y divide-slate-700/50">
            {claims.map((claim) => (
              <div
                key={claim.id}
                className={`p-6 hover:bg-slate-700/20 cursor-pointer transition ${
                  selectedClaim?.id === claim.id ? 'bg-slate-700/30' : ''
                }`}
                onClick={() => setSelectedClaim(selectedClaim?.id === claim.id ? null : claim)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-semibold text-lg">{claim.id}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(claim.status)}`}>
                        {claim.status.toUpperCase()}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-slate-400">
                      <div>
                        <p className="text-xs text-slate-500">Type</p>
                        <p className="font-medium text-white">{claim.type}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Claimant</p>
                        <p className="font-medium text-white">{claim.claimant}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Amount</p>
                        <p className="font-medium text-cyan-400">{claim.amount}</p>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500">Submitted</p>
                        <p className="font-medium text-white">{claim.submittedDate}</p>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${claim.fraudScore.includes('Low') ? 'text-green-400' : claim.fraudScore.includes('Medium') ? 'text-yellow-400' : 'text-slate-400'}`}>
                      {claim.fraudScore}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">Fraud Risk</p>
                  </div>
                </div>

                {selectedClaim?.id === claim.id && (
                  <div className="mt-4 pt-4 border-t border-slate-700/50">
                    <h4 className="font-semibold text-cyan-400 mb-3">MCP Integration Analysis:</h4>
                    <div className="bg-slate-800/50 rounded p-4 text-sm text-slate-300 mb-4">
                      <p className="mb-3">{claim.details}</p>
                    </div>

                    <div className="mb-4">
                      <p className="font-semibold mb-2">Documents Processed by MCP:</p>
                      <div className="flex flex-wrap gap-2">
                        {claim.documents.map((doc, idx) => (
                          <span key={idx} className="px-3 py-1 bg-slate-700/50 rounded-full text-xs">
                            {doc}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="bg-slate-800/30 rounded p-4 text-sm mb-4">
                      <p className="font-semibold text-cyan-400 mb-2">MCP Operations:</p>
                      <ul className="space-y-2 text-slate-300">
                        <li className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                          <span>Extracted and analyzed medical records via secure MCP server</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                          <span>Cross-referenced with historical claims data</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                          <span>Performed fraud detection without exposing PII</span>
                        </li>
                        <li className="flex items-start space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                          <span>Processing Time: {claim.processingTime}</span>
                        </li>
                      </ul>
                    </div>

                    <button className={`font-semibold px-4 py-2 rounded transition ${
                      claim.status === 'flagged'
                        ? 'bg-red-500 hover:bg-red-600'
                        : 'bg-green-500 hover:bg-green-600'
                    }`}>
                      {claim.status === 'flagged' ? 'Investigate Further' : 'Process Claim'}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* MCP Benefits */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass-effect rounded-lg p-6 border border-slate-700/50">
            <Zap className="w-8 h-8 text-cyan-400 mb-3" />
            <h3 className="font-semibold mb-2">Minutes, Not Days</h3>
            <p className="text-slate-400 text-sm">MCP integration enables instant document processing and decision making</p>
          </div>
          <div className="glass-effect rounded-lg p-6 border border-slate-700/50">
            <AlertTriangle className="w-8 h-8 text-red-400 mb-3" />
            <h3 className="font-semibold mb-2">Fraud Prevention</h3>
            <p className="text-slate-400 text-sm">AI agents spot fraud patterns across multiple data sources simultaneously</p>
          </div>
          <div className="glass-effect rounded-lg p-6 border border-slate-700/50">
            <FileCheck className="w-8 h-8 text-green-400 mb-3" />
            <h3 className="font-semibold mb-2">Data Security</h3>
            <p className="text-slate-400 text-sm">All document data flows through secure MCP servers - no raw PII exposure</p>
          </div>
        </div>
      </div>
    </div>
  )
}
