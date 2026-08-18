import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { formatNumber } from '../utils/calculations';

// jsPDF's built-in fonts have no ₹ glyph (it prints as a stray character), so spell it out
const pdfMoney = (n) => `Rs. ${formatNumber(n || 0)}`;

export function exportPDF({ amount, rate, tenure, tenureUnit, emi, totalInt, totalPay, schedule }) {
  const doc = new jsPDF();
  const now = new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });

  // Header
  doc.setFillColor(79, 70, 229);
  doc.rect(0, 0, 210, 40, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text('EMI Pro – Loan Report', 14, 20);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Generated: ${now}`, 14, 32);

  // Loan Summary
  doc.setTextColor(30, 41, 59);
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Loan Summary', 14, 58);

  autoTable(doc, {
    startY: 64,
    head: [['Parameter', 'Value']],
    body: [
      ['Loan Amount', pdfMoney(amount)],
      ['Annual Interest Rate', `${rate}%`],
      ['Loan Tenure', `${tenure} ${tenureUnit}`],
      ['Monthly EMI', pdfMoney(emi)],
      ['Total Interest', pdfMoney(totalInt)],
      ['Total Payment', pdfMoney(totalPay)],
      ['Interest %', `${((totalInt / totalPay) * 100).toFixed(1)}%`],
    ],
    styles: { fontSize: 10, cellPadding: 4 },
    headStyles: { fillColor: [79, 70, 229], textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [248, 250, 252] },
  });

  // Schedule (first 24 months)
  const y = doc.lastAutoTable.finalY + 12;
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Repayment Schedule (First 24 Months)', 14, y);

  autoTable(doc, {
    startY: y + 6,
    head: [['Month', 'EMI', 'Principal', 'Interest', 'Balance']],
    body: schedule.slice(0, 24).map(r => [
      r.month,
      pdfMoney(r.emi),
      pdfMoney(r.principalPaid),
      pdfMoney(r.interestPaid),
      pdfMoney(r.balance),
    ]),
    styles: { fontSize: 8.5, cellPadding: 3 },
    headStyles: { fillColor: [79, 70, 229], textColor: 255, fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [248, 250, 252] },
  });

  // Footer
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text('EMI Pro – Smart Loan Planner | Built for Digital Heroes | digitalheroesco.com', 14, 290);
    doc.text(`Page ${i} of ${pageCount}`, 196, 290, { align: 'right' });
  }

  doc.save('EMI-Pro-Report.pdf');
}

export function exportExcel({ amount, rate, tenure, tenureUnit, emi, totalInt, totalPay, schedule }) {
  const wb = XLSX.utils.book_new();

  // Summary sheet
  const summary = [
    ['EMI Pro – Loan Report'],
    [],
    ['Loan Details'],
    ['Loan Amount', amount],
    ['Annual Interest Rate (%)', rate],
    ['Tenure', `${tenure} ${tenureUnit}`],
    [],
    ['Loan Summary'],
    ['Monthly EMI', emi],
    ['Total Interest', totalInt],
    ['Total Payment', totalPay],
    ['Interest %', ((totalInt / totalPay) * 100).toFixed(2)],
  ];
  const ws1 = XLSX.utils.aoa_to_sheet(summary);
  XLSX.utils.book_append_sheet(wb, ws1, 'Summary');

  // Schedule sheet
  const headers = ['Month', 'EMI (₹)', 'Principal Paid (₹)', 'Interest Paid (₹)', 'Balance (₹)'];
  const rows = schedule.map(r => [r.month, r.emi, r.principalPaid, r.interestPaid, r.balance]);
  const ws2 = XLSX.utils.aoa_to_sheet([headers, ...rows]);
  XLSX.utils.book_append_sheet(wb, ws2, 'Amortization Schedule');

  XLSX.writeFile(wb, 'EMI-Pro-Schedule.xlsx');
}
