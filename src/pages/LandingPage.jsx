import React from 'react'
import { Zap, Shield, FileText, Users, TrendingUp, Lightbulb, ArrowRight, CheckCircle } from 'lucide-react'

export default function LandingPage({ onSelectApp }) {
  const applications = [
    {
      id: 'riskManagement',
      name: 'Risk & Fraud Detection',
      description: 'Real-time anomaly detection in financial transactions with AI-powered insights without exposing raw PII data.',
      icon: Shield,
      features: ['Real-time monitoring', 'PII protection', 'Anomaly detection', 'Suspicious reports'],
      color: 'from-red-500 to-red-600'
    },
    {
      id: 'claimsProcessing',
      name: 'Claims Processing',
      description: 'Accelerate claim intake and fraud detection by integrating medical records and policy documents in minutes.',
      icon: FileText,
      features: ['Instant intake', 'Fraud detection', 'Multi-source data', 'Fast resolution'],
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'customerService',
      name: 'Customer Support Hub',
      description: 'Empower call center staff with instant customer history, policy details, and recent claims before answering.',
      icon: Users,
      features: ['Customer summary', 'Policy history', 'Recent claims', 'Instant access'],
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'lending',
      name: 'Lending & Coverage',
      description: 'Offer usage-based or just-in-time coverage by querying real-time data on vehicle telematics and credit health.',
      icon: TrendingUp,
      features: ['Real-time data', 'Usage-based pricing', 'Credit assessment', 'Dynamic coverage'],
      color: 'from-purple-500 to-purple-600'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-700"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 border-b border-slate-700/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Zap className="w-8 h-8 text-cyan-400" />
            <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              KwartzAI
            </span>
          </div>
          <div className="text-sm text-slate-400">
            MCP Integration Platform for Financial Institutions
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent leading-tight">
            The Future of Digital Transformation
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-8">
            Reduce AI integration costs by up to 40% with Model Context Protocol. Connect AI agents to your data silos without building custom connectors.
          </p>
          <div className="flex justify-center space-x-4">
            <div className="flex items-center space-x-2 text-green-400">
              <CheckCircle className="w-5 h-5" />
              <span>PII Protection</span>
            </div>
            <div className="flex items-center space-x-2 text-green-400">
              <CheckCircle className="w-5 h-5" />
              <span>Real-time Insights</span>
            </div>
            <div className="flex items-center space-x-2 text-green-400">
              <CheckCircle className="w-5 h-5" />
              <span>Compliant Integration</span>
            </div>
          </div>
        </div>

        {/* Key Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          <div className="glass-effect rounded-xl p-6">
            <Lightbulb className="w-8 h-8 text-yellow-400 mb-3" />
            <h3 className="font-semibold mb-2">40% Cost Reduction</h3>
            <p className="text-slate-300 text-sm">Eliminate custom connector development with MCP servers that wrap sensitive data sources.</p>
          </div>
          <div className="glass-effect rounded-xl p-6">
            <Shield className="w-8 h-8 text-red-400 mb-3" />
            <h3 className="font-semibold mb-2">Enterprise Security</h3>
            <p className="text-slate-300 text-sm">AI agents access data through secure MCP servers without ever seeing raw PII data.</p>
          </div>
          <div className="glass-effect rounded-xl p-6">
            <Zap className="w-8 h-8 text-cyan-400 mb-3" />
            <h3 className="font-semibold mb-2">Real-time Operations</h3>
            <p className="text-slate-300 text-sm">Query live data instantly for risk assessment, claims processing, and decision making.</p>
          </div>
        </div>

        {/* Applications Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Select Your Application</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {applications.map((app) => {
              const Icon = app.icon
              return (
                <div
                  key={app.id}
                  className="group relative cursor-pointer"
                  onClick={() => onSelectApp(app.id)}
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${app.color} rounded-xl opacity-0 group-hover:opacity-100 blur transition duration-500`}></div>
                  <div className="relative bg-slate-800/40 backdrop-blur-xl p-8 rounded-xl border border-slate-700/50 group-hover:border-slate-600 transition duration-300">
                    <div className={`w-12 h-12 bg-gradient-to-r ${app.color} rounded-lg flex items-center justify-center mb-4`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-cyan-400 transition">
                      {app.name}
                    </h3>
                    <p className="text-slate-300 mb-4 text-sm">
                      {app.description}
                    </p>
                    <div className="space-y-2 mb-6">
                      {app.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2 text-slate-400 text-sm">
                          <CheckCircle className="w-4 h-4 text-cyan-400" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center space-x-2 text-cyan-400 group-hover:space-x-3 transition-all">
                      <span>Launch App</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Target Industries */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="glass-effect rounded-xl p-8">
            <h3 className="text-xl font-semibold mb-4">For Filipino Financial Institutions</h3>
            <ul className="space-y-3 text-slate-300">
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                <span>Meets BSP requirements for AI integration and ethics</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                <span>Compliant with Philippine financial regulations</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                <span>Designed for lending institutions and insurance companies</span>
              </li>
            </ul>
          </div>
          <div className="glass-effect rounded-xl p-8">
            <h3 className="text-xl font-semibold mb-4">Supported Use Cases</h3>
            <ul className="space-y-3 text-slate-300">
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                <span>Real-time risk assessment and anomaly detection</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                <span>Accelerated claims processing and intake</span>
              </li>
              <li className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                <span>Enhanced customer service with instant data access</span>
              </li>
            </ul>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center py-12 px-8 glass-effect rounded-xl border-2 border-cyan-500/50">
          <h2 className="text-2xl font-bold mb-4">Ready to Transform Your Operations?</h2>
          <p className="text-slate-300 mb-6">
            Explore any application above to see how KwartzAI can streamline your workflows with AI-powered MCP integration.
          </p>
          <p className="text-lg text-cyan-400 font-semibold mb-2">
            Interested in learning more?
          </p>
          <p className="text-slate-300">
            Contact our team at <a href="mailto:kwartzai@gmail.com" className="text-cyan-400 hover:text-cyan-300 underline font-semibold">kwartzai@gmail.com</a>
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-slate-700/50 mt-20 py-8 text-center text-slate-400">
        <p>&copy; 2026 KwartzAI. Transforming Financial Institutions with MCP Integration.</p>
      </footer>
    </div>
  )
}
