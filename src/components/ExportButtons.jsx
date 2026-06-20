import React, { useState } from 'react';
import { FileText, FileSpreadsheet, Loader } from 'lucide-react';

export function ExportButtons({ onExportPDF, onExportExcel, disabled }) {
  const [loadingPDF,  setLoadingPDF]  = useState(false);
  const [loadingXLSX, setLoadingXLSX] = useState(false);

  const handlePDF = async () => {
    setLoadingPDF(true);
    try { await onExportPDF(); } finally { setLoadingPDF(false); }
  };

  const handleXLSX = async () => {
    setLoadingXLSX(true);
    try { await onExportExcel(); } finally { setLoadingXLSX(false); }
  };

  return (
    <div className="flex gap-2 flex-wrap">
      <button onClick={handlePDF} disabled={disabled || loadingPDF} className="btn-secondary">
        {loadingPDF ? <Loader className="w-3.5 h-3.5 animate-spin" /> : <FileText className="w-3.5 h-3.5" />}
        PDF
      </button>
      <button onClick={handleXLSX} disabled={disabled || loadingXLSX} className="btn-secondary">
        {loadingXLSX ? <Loader className="w-3.5 h-3.5 animate-spin" /> : <FileSpreadsheet className="w-3.5 h-3.5" />}
        Excel
      </button>
    </div>
  );
}
