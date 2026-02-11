# KwartzAI Demo - Landing Page

A modern, interactive landing page for KwartzAI, showcasing MCP integration solutions for Filipino financial institutions.

## Features

- **Landing Page**: Hero section with value proposition and application selector
- **Risk & Fraud Detection**: Real-time transaction monitoring with AI-powered anomaly detection
- **Claims Processing**: Accelerated claim intake and fraud detection using multi-source data
- **Customer Support Hub**: Call center interface with instant customer profile summaries
- **Lending & Coverage**: Smart lending decisions using real-time risk assessment

## Project Structure

```
kwartzai-demo/
├── src/
│   ├── pages/
│   │   ├── LandingPage.jsx           # Main landing page
│   │   ├── RiskManagementApp.jsx     # Risk & Fraud Detection interface
│   │   ├── ClaimsProcessingApp.jsx   # Claims Processing interface
│   │   ├── CustomerServiceApp.jsx    # Customer Support Hub interface
│   │   └── LendingApp.jsx            # Lending & Coverage interface
│   ├── App.jsx                       # Main app router
│   ├── main.jsx                      # React entry point
│   └── index.css                     # Global styles
├── index.html                        # HTML template
├── package.json                      # Dependencies
├── vite.config.js                    # Vite configuration
├── tailwind.config.js                # Tailwind CSS configuration
└── postcss.config.js                 # PostCSS configuration
```

## Technology Stack

- **React 18**: UI framework
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **PostCSS & Autoprefixer**: CSS processing

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Development

Start the development server:
```bash
npm run dev
```

The application will run at `http://localhost:3000`

## Build

Create an optimized production build:
```bash
npm run build
```

## Applications Overview

### Landing Page
- Hero section highlighting KwartzAI's value proposition
- MCP integration benefits showcase
- Four application cards for selection
- Information on Filipino financial institution compliance

### Risk & Fraud Detection
- Real-time transaction monitoring dashboard
- Risk assessment visualization (High/Medium/Low)
- MCP integration details showing secure data access
- Suspicious Activity Report (SAR) triggering capability
- Metrics: Total Transactions, Flagged Alerts, Under Investigation, Processed Value

### Claims Processing
- Active claims management interface
- Fraud detection scoring
- Multi-source document processing via MCP
- Processing time tracking
- Status: Approved, Processing, Flagged
- Metrics: Claims Processed, Avg Processing Time, Fraud Detected, Total Value

### Customer Support Hub
- Customer queue with status indicators
- Complete customer profile drawer
- Active policies and recent claims history
- MCP-powered recommendations for support staff
- Call center metrics: Active Calls, Queued, Handle Time, Satisfaction

### Lending & Coverage
- Loan application management
- Real-time credit and income verification
- Vehicle telematics integration for usage-based pricing
- Employment and prior loan history
- Dynamic interest rate assignment
- Metrics: Total Loans, Portfolio Value, Default Rate, Approval Time

## MCP Integration Features

All applications demonstrate:
- **Secure Data Access**: Sensitive data wrapped in MCP servers
- **Real-time Querying**: Live data without custom connectors
- **PII Protection**: Raw customer data never exposed to AI models
- **Multi-source Integration**: Simultaneous data access from multiple systems
- **AI-powered Insights**: Automated analysis and recommendations

## Design

- Modern gradient backgrounds with glassmorphism effects
- Dark theme optimized for financial operations
- Responsive grid layouts for desktop and mobile
- Interactive components with hover states
- Clear status indicators and visual hierarchy

## Usage

1. Open the landing page
2. Click on any application card to explore its interface
3. Each application demonstrates different MCP use cases
4. Click "Back" button to return to the landing page
5. Explore different features and data presented in each app

## License

© 2026 KwartzAI. All rights reserved.
