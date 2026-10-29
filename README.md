# EMI Pro – Smart Loan Planner

A professional fintech web application for loan planning, EMI calculation, and financial analysis.

## Features

- 📊 **EMI Calculator** – Real-time EMI with validation
- 💰 **Result Dashboard** – Animated KPI cards with copy/share
- 🥧 **Interactive Charts** – Principal vs Interest breakdown
- 📋 **Amortization Schedule** – Full table with pagination, search & sorting
- ⚖️ **Loan Comparison** – Compare up to 3 loans side-by-side
- ⚡ **Prepayment Simulator** – Calculate months/interest saved
- 🛡️ **Eligibility Estimator** – Safe EMI & loan amount based on income
- 📈 **Rate Simulator** – Live EMI updates with interactive slider
- 🏷️ **Loan Presets** – Home, Car, Education, Personal
- 🕐 **History** – LocalStorage-backed calculation history
- 📄 **PDF Export** – Professional report with schedule
- 📊 **Excel Export** – Full amortization schedule as XLSX
- 📋 **Copy & Share** – One-click result sharing
- 🌙 **Dark Mode** – Persisted across sessions
- 💬 **Tooltips** – Educational explanations for financial terms
- 🔗 **Shareable links** – Inputs are kept in the URL (`?amount=2500000&rate=8.5&tenure=20&unit=years`)
- 0️⃣ **No-cost EMI** – 0% interest loans are supported
- 🖨️ **Print-friendly** – Printing the page keeps only the results

## Tech Stack

| Tool | Version |
|------|---------|
| React | 18 |
| Vite | 5 |
| Tailwind CSS | 3 |
| Recharts | 2 |
| jsPDF + autotable | 2 |
| XLSX | 0.18 |
| Lucide React | 0.363 |
| Vitest | 1 |

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run the calculation tests
npm test
```

## Deploy to Vercel

### Option 1: Vercel CLI

```bash
npm install -g vercel
vercel
```

### Option 2: GitHub Integration

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Framework: **Vite** (auto-detected)
5. Build: `npm run build`
6. Output: `dist`
7. Deploy

### Option 3: Drag & Drop

```bash
npm run build
# Drag the dist/ folder to vercel.com/new
```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── EMICalculator.jsx
│   ├── ResultDashboard.jsx
│   ├── LoanChart.jsx
│   ├── AmortizationTable.jsx
│   ├── LoanComparison.jsx
│   ├── PrepaymentCalculator.jsx
│   ├── EligibilityEstimator.jsx
│   ├── RateSimulator.jsx
│   ├── HistoryPanel.jsx
│   ├── ExportButtons.jsx
│   ├── Tooltip.jsx
│   └── Footer.jsx
├── hooks/
│   ├── useEMI.js
│   ├── useTheme.js
│   └── useHistory.js
├── utils/
│   ├── calculations.js
│   └── exportUtils.js
├── data/
│   └── presets.js
├── App.jsx
├── main.jsx
└── index.css
```

## EMI Formula

```
EMI = P × r × (1 + r)^n / ((1 + r)^n - 1)

Where:
  P = Principal (loan amount)
  r = Monthly interest rate (annual rate / 12 / 100)
  n = Tenure in months
```

---

Built as part of the Digital Heroes Developer Trial Project.  
[digitalheroesco.com](https://digitalheroesco.com)
# EMI-PRO
