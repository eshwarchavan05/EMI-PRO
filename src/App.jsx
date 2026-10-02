import React, { useRef, useState } from 'react';
import { Navbar }               from './components/Navbar';
import { Hero }                 from './components/Hero';
import { EMICalculator }        from './components/EMICalculator';
import { ResultDashboard }      from './components/ResultDashboard';
import { LoanChart }            from './components/LoanChart';
import { AmortizationTable }    from './components/AmortizationTable';
import { LoanComparison }       from './components/LoanComparison';
import { PrepaymentCalculator } from './components/PrepaymentCalculator';
import { EligibilityEstimator } from './components/EligibilityEstimator';
import { RateSimulator }        from './components/RateSimulator';
import { HistoryPanel }         from './components/HistoryPanel';
import { ExportButtons }        from './components/ExportButtons';
import { Footer }               from './components/Footer';
import { useTheme }             from './hooks/useTheme';
import { useEMI }               from './hooks/useEMI';
import { useHistory }           from './hooks/useHistory';

// jsPDF + xlsx are ~1 MB, so they're only fetched when someone exports
const loadExporters = () => import('./utils/exportUtils');

const TABS = [
  { id: 'calculator',   label: 'Calculator' },
  { id: 'comparison',   label: 'Compare' },
  { id: 'prepayment',   label: 'Prepayment' },
  { id: 'eligibility',  label: 'Eligibility' },
  { id: 'rate',         label: 'Rate impact' },
  { id: 'history',      label: 'History' },
];

export default function App() {
  const { dark, toggleTheme } = useTheme();
  const emi = useEMI();
  const { history, save, remove, clearAll } = useHistory();
  const [activeTab, setActiveTab] = useState('calculator');
  const calcRef = useRef(null);

  const handleStart = () => calcRef.current?.scrollIntoView({ behavior: 'smooth' });

  const handleSave = () => {
    save({
      amount:    emi.amount,
      rate:      emi.rate,
      tenure:    emi.tenure,
      tenureUnit: emi.tenureUnit,
      emi:       Math.round(emi.emi),
      totalInt:  Math.round(emi.totalInt),
      totalPay:  Math.round(emi.totalPay),
    });
  };

  const handleReuse = (h) => {
    emi.setAmount(h.amount);
    emi.setRate(h.rate);
    emi.setTenure(h.tenure);
    emi.setTenureUnit(h.tenureUnit);
    setActiveTab('calculator');
    calcRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const exportData = {
    amount:   emi.amount,
    rate:     emi.rate,
    tenure:   emi.tenure,
    tenureUnit: emi.tenureUnit,
    emi:      emi.emi,
    totalInt: emi.totalInt,
    totalPay: emi.totalPay,
    schedule: emi.schedule,
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      <Navbar dark={dark} toggleTheme={toggleTheme} />

      <main>
        <div className="no-print">
          <Hero onStart={handleStart} />
        </div>

        <div ref={calcRef} className="max-w-6xl mx-auto px-4 sm:px-6 pb-20 pt-8 sm:pt-10">
          {/* Tab navigation */}
          <nav
            role="tablist"
            aria-label="Calculator sections"
            onKeyDown={e => {
              // arrow keys move between tabs
              if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
              const i = TABS.findIndex(t => t.id === activeTab);
              const next = TABS[(i + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length];
              setActiveTab(next.id);
              document.getElementById(`tab-${next.id}`)?.focus();
            }}
            className="flex gap-0 border-b border-zinc-200 dark:border-zinc-800 mb-10 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0"
          >
            {TABS.map(tab => (
              <button
                key={tab.id}
                id={`tab-${tab.id}`}
                role="tab"
                aria-selected={activeTab === tab.id}
                tabIndex={activeTab === tab.id ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors duration-150 ${
                  activeTab === tab.id ? 'tab-active' : 'tab-inactive'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {activeTab === 'calculator' && (
            <div className="space-y-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                <div className="lg:col-span-5">
                  <EMICalculator emi={emi} />
                </div>

                <div className="lg:col-span-7 space-y-6">
                  <ResultDashboard
                    emi={emi.emi}
                    totalInt={emi.totalInt}
                    totalPay={emi.totalPay}
                    amount={emi.amount}
                    tenureMonths={emi.tenureMonths}
                    onSave={handleSave}
                  />

                  {emi.isValid && <LoanChart amount={emi.amount} totalInt={emi.totalInt} />}
                </div>
              </div>

              {emi.isValid && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                  <div>
                    <p className="section-title">Export report</p>
                    <p className="section-desc">Download your calculation as PDF or spreadsheet.</p>
                  </div>
                  <ExportButtons
                    disabled={!emi.isValid}
                    onExportPDF={() => loadExporters().then(m => m.exportPDF(exportData))}
                    onExportExcel={() => loadExporters().then(m => m.exportExcel(exportData))}
                  />
                </div>
              )}

              {emi.schedule.length > 0 && (
                <AmortizationTable schedule={emi.schedule} />
              )}
            </div>
          )}

          {activeTab === 'comparison' && <LoanComparison />}

          {activeTab === 'prepayment' && (
            <div className="max-w-3xl">
              <PrepaymentCalculator
                principal={emi.amount}
                annualRate={emi.rate}
                tenureMonths={emi.tenureMonths}
              />
            </div>
          )}

          {activeTab === 'eligibility' && (
            <div className="max-w-3xl">
              <EligibilityEstimator />
            </div>
          )}

          {activeTab === 'rate' && (
            <div className="max-w-3xl">
              <RateSimulator
                amount={emi.amount}
                tenure={emi.tenure}
                tenureUnit={emi.tenureUnit}
              />
            </div>
          )}

          {activeTab === 'history' && (
            <div className="max-w-3xl">
              <HistoryPanel
                history={history}
                onReuse={handleReuse}
                onDelete={remove}
                onClear={clearAll}
              />
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
