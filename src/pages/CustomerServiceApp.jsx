import React, { useState } from 'react'
import { ArrowLeft, Users, Phone, Clock, FileText, CheckCircle, MessageCircle, MapPin } from 'lucide-react'

export default function CustomerServiceApp({ onBack }) {
  const [selectedCustomer, setSelectedCustomer] = useState(null)

  const customers = [
    {
      id: 'C-45823',
      name: 'Maria Santos',
      phone: '(555) 123-4567',
      status: 'Active Call',
      waitTime: '2 minutes',
      policies: [
        { id: 'AUTO-2024-001', type: 'Auto Insurance', premium: '₱89/month' },
        { id: 'HOME-2024-002', type: 'Homeowner Insurance', premium: '₱156/month' }
      ],
      recentClaims: [
        { date: '2024-01-15', type: 'Auto', amount: '₱2,800', status: 'Approved' }
      ],
      callReason: 'Policy renewal inquiry',
      nextAction: 'Offer bundled discount - customer qualifies for 15% savings'
    },
    {
      id: 'C-91234',
      name: 'Juan Dela Cruz',
      phone: '(555) 234-5678',
      status: 'Queued',
      waitTime: '5 minutes',
      policies: [
        { id: 'HEALTH-2024-003', type: 'Health Insurance', premium: '₱45/month' }
      ],
      recentClaims: [
        { date: '2024-02-01', type: 'Health', amount: '₱1,200', status: 'Processing' },
        { date: '2024-01-10', type: 'Health', amount: '₱850', status: 'Approved' }
      ],
      callReason: 'Claim status update',
      nextAction: 'Inform of approval - funds disbursing tomorrow'
    },
    {
      id: 'C-67891',
      name: 'Rosa Martinez',
      phone: '(555) 345-6789',
      status: 'Queued',
      waitTime: '8 minutes',
      policies: [
        { id: 'DISABILITY-2024-004', type: 'Disability Insurance', premium: '₱32/month' },
        { id: 'AUTO-2024-005', type: 'Auto Insurance', premium: '₱72/month' }
      ],
      recentClaims: [],
      callReason: 'Coverage modification request',
      nextAction: 'Explain coverage options and premium adjustments'
    }
  ]

  const getStatusColor = (status) => {
    switch(status) {
      case 'Active Call': return 'text-green-400 bg-green-400/10'
      case 'Queued': return 'text-blue-400 bg-blue-400/10'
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
              <h1 className="text-2xl font-bold">Customer Support Hub</h1>
              <p className="text-sm text-slate-400">Call center with instant customer summary</p>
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
                <p className="text-slate-400 text-sm">Active Calls</p>
                <p className="text-2xl font-bold mt-1">12</p>
              </div>
              <Phone className="w-8 h-8 text-green-400" />
            </div>
          </div>
          <div className="glass-effect rounded-lg p-6 border border-slate-700/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Queued Customers</p>
                <p className="text-2xl font-bold mt-1">23</p>
              </div>
              <Users className="w-8 h-8 text-blue-400" />
            </div>
          </div>
          <div className="glass-effect rounded-lg p-6 border border-slate-700/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Avg Handle Time</p>
                <p className="text-2xl font-bold mt-1">4.2 min</p>
              </div>
              <Clock className="w-8 h-8 text-cyan-400" />
            </div>
          </div>
          <div className="glass-effect rounded-lg p-6 border border-slate-700/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-400 text-sm">Customer Satisfaction</p>
                <p className="text-2xl font-bold mt-1 text-green-400">9.2/10</p>
              </div>
              <MessageCircle className="w-8 h-8 text-green-400" />
            </div>
          </div>
        </div>

        {/* Customer Queue */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Customer List */}
          <div className="lg:col-span-1">
            <div className="glass-effect rounded-lg border border-slate-700/50">
              <div className="p-6 border-b border-slate-700/50">
                <h2 className="text-lg font-semibold">Customers</h2>
              </div>
              <div className="divide-y divide-slate-700/50">
                {customers.map((customer) => (
                  <div
                    key={customer.id}
                    className={`p-4 hover:bg-slate-700/20 cursor-pointer transition ${
                      selectedCustomer?.id === customer.id ? 'bg-slate-700/30 border-l-2 border-cyan-400' : ''
                    }`}
                    onClick={() => setSelectedCustomer(customer)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{customer.name}</p>
                        <p className="text-xs text-slate-400 mt-1">{customer.id}</p>
                        <span className={`inline-block text-xs font-semibold px-2 py-1 rounded mt-2 ${getStatusColor(customer.status)}`}>
                          {customer.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Customer Details */}
          <div className="lg:col-span-2">
            {selectedCustomer ? (
              <div className="glass-effect rounded-lg border border-slate-700/50">
                <div className="p-6 border-b border-slate-700/50">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-2xl font-bold">{selectedCustomer.name}</h2>
                      <p className="text-slate-400 text-sm mt-1">{selectedCustomer.id}</p>
                    </div>
                    <span className={`px-4 py-2 rounded-lg font-semibold text-sm ${getStatusColor(selectedCustomer.status)}`}>
                      {selectedCustomer.status}
                    </span>
                  </div>

                  <div className="flex items-center space-x-4 text-sm text-slate-300 mb-4">
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4 text-cyan-400" />
                      <span>{selectedCustomer.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-cyan-400" />
                      <span>Wait: {selectedCustomer.waitTime}</span>
                    </div>
                  </div>

                  <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-4">
                    <p className="font-semibold text-cyan-400 mb-2">Call Reason:</p>
                    <p className="text-sm text-slate-300">{selectedCustomer.callReason}</p>
                  </div>
                </div>

                {/* Policies */}
                <div className="p-6 border-b border-slate-700/50">
                  <h3 className="font-semibold mb-3 flex items-center space-x-2">
                    <FileText className="w-5 h-5 text-blue-400" />
                    <span>Active Policies</span>
                  </h3>
                  <div className="space-y-2">
                    {selectedCustomer.policies.map((policy) => (
                      <div key={policy.id} className="bg-slate-700/30 rounded p-3 text-sm">
                        <div className="flex items-center justify-between">
                          <span className="font-medium">{policy.type}</span>
                          <span className="text-cyan-400 font-semibold">{policy.premium}</span>
                        </div>
                        <p className="text-slate-400 text-xs mt-1">{policy.id}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Claims */}
                {selectedCustomer.recentClaims.length > 0 && (
                  <div className="p-6 border-b border-slate-700/50">
                    <h3 className="font-semibold mb-3 flex items-center space-x-2">
                      <FileText className="w-5 h-5 text-yellow-400" />
                      <span>Recent Claims</span>
                    </h3>
                    <div className="space-y-2">
                      {selectedCustomer.recentClaims.map((claim, idx) => (
                        <div key={idx} className="bg-slate-700/30 rounded p-3 text-sm">
                          <div className="flex items-center justify-between">
                            <div>
                              <span className="font-medium">{claim.type} Claim</span>
                              <p className="text-slate-400 text-xs mt-1">{claim.date}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-cyan-400 font-semibold">{claim.amount}</p>
                              <p className={`text-xs font-semibold ${claim.status === 'Approved' ? 'text-green-400' : 'text-yellow-400'}`}>
                                {claim.status}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Recommended Action */}
                <div className="p-6 bg-gradient-to-r from-green-500/10 to-cyan-500/10 border-t border-slate-700/50">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-green-400 mb-1">MCP-Powered Recommendation:</p>
                      <p className="text-sm text-slate-300">{selectedCustomer.nextAction}</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="glass-effect rounded-lg border border-slate-700/50 p-12 text-center">
                <Users className="w-12 h-12 text-slate-500 mx-auto mb-4" />
                <p className="text-slate-400">Select a customer to view their complete profile</p>
                <p className="text-sm text-slate-500 mt-2">MCP integration pulls policies, claims history, and personalized recommendations instantly</p>
              </div>
            )}
          </div>
        </div>

        {/* MCP Integration Benefits */}
        <div className="mt-8 glass-effect rounded-lg p-6 border border-slate-700/50">
          <h3 className="text-lg font-semibold mb-4">MCP Integration Benefits for Support Staff</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">Complete Customer View</p>
                <p className="text-slate-400 text-sm">Instant access to all policies and claims without manual lookups</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">Faster Resolution Times</p>
                <p className="text-slate-400 text-sm">AI agents analyze data in seconds to provide recommendations</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium">Better Customer Service</p>
                <p className="text-slate-400 text-sm">Personalized insights increase customer satisfaction and loyalty</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
