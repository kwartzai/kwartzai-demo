import React, { useState } from 'react'
import { ArrowLeft, AlertTriangle, TrendingUp, AlertCircle, CheckCircle, Clock, DollarSign } from 'lucide-react'

export default function RiskManagementApp({ onBack }) {
  const [selectedAlert, setSelectedAlert] = useState(null)

  const transactions = [
    {
      id: 1,
      type: 'Wire Transfer',
      amount: '₱250,000',
      timestamp: '2024-02-11 14:32:45',
      risk: 'high',
      reason: 'Unusual amount for this account',
      status: 'flagged',
      details: 'Account typically receives payments under ₱50K. This transfer exceeds normal patterns.'
    },
    {
      id: 2,
      type: 'Credit Card Transaction',
      amount: '₱5,680',
      timestamp: '2024-02-11 12:15:02',
      risk: 'medium',
      reason: 'Multiple rapid transactions',
      status: 'investigating',
      details: 'Third transaction in 30 minutes from different merchants.'
    },
    {
      id: 3,
      type: 'ATM Withdrawal',
      amount: '₱8,000',
      timestamp: '2024-02-11 10:45:30',
      risk: 'low',
      reason: 'Within normal limits',
      status: 'approved',
      details: 'Consistent with customer behavior patterns.'
    },
    {
      id: 4,
      type: 'Cheque Deposit',
      amount: '₱120,000',
      timestamp: '2024-02-10 16:20:15',
      risk: 'high',
      reason: 'Foreign entity - sanctions check needed',
      status: 'blocked',
      details: 'Requires verification against SWIFT sanctions database.'
    }
  ]

  const getRiskColor = (risk) => {
    switch(risk) {
      case 'high': return 'text-red-500 bg-red-500/10'
      case 'medium': return 'text-yellow-500 bg-yellow-500/10'
      case 'low': return 'text-green-500 bg-green-500/10'
      default: return 'text-slate-500 bg-slate-500/10'
    }
  }

  const getStatusIcon = (status) => {
    switch(status) {
      case 'flagged': return <AlertTriangle className="w-5 h-5" />
      case 'investigating': return <Clock className="w-5 h-5" />
      case 'approved': return <CheckCircle className="w-5 h-5" />
      case 'blocked': return <AlertCircle className="w-5 h-5" />
      default: return null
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
              <h1 className="text-2xl font-bold">Risk & Fraud Detection</h1>
              <p className="text-sm text-slate-400">Real-time transaction monitoring</p>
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
                <p className="text-slate-400 text-sm">Total Transactions</p>
                <p className="text-2xl font-bold mt-1">4,287</p>
              </div>
              <TrendingUp className="w-8 h-8 text-blue-400" />
            </div>
          </div>
          <div className="glass-effect rounded-lg p-6 border border-slate-700/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Flagged Alerts</p>
                <p className="text-2xl font-bold mt-1 text-red-400">12</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-400" />
            </div>
          </div>
          <div className="glass-effect rounded-lg p-6 border border-slate-700/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Under Investigation</p>
                <p className="text-2xl font-bold mt-1 text-yellow-400">3</p>
              </div>
              <Clock className="w-8 h-8 text-yellow-400" />
            </div>
          </div>
          <div className="glass-effect rounded-lg p-6 border border-slate-700/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Processed Value</p>
                <p className="text-2xl font-bold mt-1 text-cyan-400">$42.5M</p>
              </div>
              <DollarSign className="w-8 h-8 text-cyan-400" />
            </div>
          </div>
        </div>

        {/* Transaction Alerts */}
        <div className="glass-effect rounded-lg border border-slate-700/50">
          <div className="p-6 border-b border-slate-700/50">
            <h2 className="text-xl font-semibold">Recent Transactions - Risk Analysis</h2>
            <p className="text-slate-400 text-sm mt-1">Click any transaction for detailed MCP analysis</p>
          </div>

          <div className="divide-y divide-slate-700/50">
            {transactions.map((tx) => (
              <div
                key={tx.id}
                className={`p-6 hover:bg-slate-700/20 cursor-pointer transition ${
                  selectedAlert?.id === tx.id ? 'bg-slate-700/30' : ''
                }`}
                onClick={() => setSelectedAlert(selectedAlert?.id === tx.id ? null : tx)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start space-x-4">
                    <div className={`p-2 rounded-lg ${getRiskColor(tx.risk)}`}>
                      {getStatusIcon(tx.status)}
                    </div>
                    <div>
                      <h3 className="font-semibold">{tx.type}</h3>
                      <p className="text-slate-400 text-sm">{tx.timestamp}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">{tx.amount}</p>
                    <p className={`text-xs font-semibold ${getRiskColor(tx.risk)}`}>
                      {tx.risk.toUpperCase()} RISK
                    </p>
                  </div>
                </div>

                <div className="ml-12">
                  <p className="text-slate-300 text-sm">
                    <span className="font-semibold">Reason:</span> {tx.reason}
                  </p>
                  <p className="text-slate-400 text-xs mt-2">Status: <span className="capitalize font-semibold">{tx.status}</span></p>
                </div>

                {selectedAlert?.id === tx.id && (
                  <div className="mt-4 ml-12 pt-4 border-t border-slate-700/50">
                    <h4 className="font-semibold text-cyan-400 mb-3">MCP Analysis Details:</h4>
                    <div className="bg-slate-800/50 rounded p-4 text-sm text-slate-300">
                      <p className="mb-3">{tx.details}</p>
                      <div className="space-y-2">
                        <p><span className="text-cyan-400">→</span> Connected to SWIFT sanctions database via MCP</p>
                        <p><span className="text-cyan-400">→</span> Cross-referenced with internal risk engine</p>
                        <p><span className="text-cyan-400">→</span> PII data protected through MCP server wrapper</p>
                        <p><span className="text-cyan-400">→</span> Real-time anomaly detection completed</p>
                      </div>
                    </div>
                    <button className="mt-3 bg-red-500 hover:bg-red-600 px-4 py-2 rounded text-sm font-semibold transition">
                      Initiate SAR Investigation
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* MCP Integration Info */}
        <div className="mt-8 glass-effect rounded-lg p-6 border border-slate-700/50">
          <h3 className="text-lg font-semibold mb-4">MCP Integration Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">Secure Data Access</p>
                <p className="text-slate-400 text-sm">MCP servers wrap sensitive SWIFT and sanctions data</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">Real-time Querying</p>
                <p className="text-slate-400 text-sm">AI agents access live data without custom connectors</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">PII Protection</p>
                <p className="text-slate-400 text-sm">Raw customer data never exposed to AI models</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">Automated Reports</p>
                <p className="text-slate-400 text-sm">Draft suspicious activity reports instantly</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
