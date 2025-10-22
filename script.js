function calculateTax() {
  const grossIncome = parseFloat(document.getElementById('income').value) || 0;
  const married = document.getElementById('married').value === 'true';
  const providentFund = parseFloat(document.getElementById('pf').value) || 0;
  const cit = parseFloat(document.getElementById('cit').value) || 0;
  const ssf = parseFloat(document.getElementById('ssf').value) || 0;
  const insurance = parseFloat(document.getElementById('insurance').value) || 0;
  const misc = parseFloat(document.getElementById('misc').value) || 0;

  // === Step 1: Basic Exemption (FY 2082/83) ===
  const exemption = married ? 600000 : 500000;

  // === Step 2: Deductions ===
  const insuranceDeduction = Math.min(insurance, 40000); // Max Rs. 40,000
  const retirementDeduction = Math.min(providentFund + cit + ssf, 500000); // Max Rs. 500,000
  const totalDeduction = insuranceDeduction + retirementDeduction + misc;

  // === Step 3: Taxable Income ===
  const taxableIncome = Math.max(0, grossIncome - exemption - totalDeduction);

  // === Step 4: Progressive Tax Slabs (FY 2082/83) ===
  const slabs = married
    ? [
        { upto: 600000, rate: 0.01 },
        { upto: 800000, rate: 0.10 },
        { upto: 1100000, rate: 0.20 },
        { upto: 2000000, rate: 0.30 },
        { upto: 5000000, rate: 0.36 },
        { upto: Infinity, rate: 0.39 },
      ]
    : [
        { upto: 500000, rate: 0.01 },
        { upto: 700000, rate: 0.10 },
        { upto: 1000000, rate: 0.20 },
        { upto: 2000000, rate: 0.30 },
        { upto: 5000000, rate: 0.36 },
        { upto: Infinity, rate: 0.39 },
      ];

  // === Step 5: Calculate Tax ===
  let remaining = taxableIncome;
  let lastLimit = 0;
  let tax = 0;

  for (const s of slabs) {
    if (remaining <= 0) break;
    const slabAmount = Math.min(remaining, s.upto - lastLimit);
    tax += slabAmount * s.rate;
    remaining -= slabAmount;
    lastLimit = s.upto;
  }

  // === Step 6: Net Income ===
  const netIncome = grossIncome - tax;

  // === Step 7: Output Results ===
  const resultDiv = document.getElementById('result');
  resultDiv.style.display = 'block';
  resultDiv.innerHTML = `
    <strong>Tax Summary (FY 2082/83):</strong><br>
    Gross Income: Rs ${grossIncome.toLocaleString()}<br>
    Exemption: Rs ${exemption.toLocaleString()}<br>
    PF + CIT + SSF Deduction: Rs ${retirementDeduction.toLocaleString()}<br>
    Insurance Deduction: Rs ${insuranceDeduction.toLocaleString()}<br>
    Miscellaneous Deduction: Rs ${misc.toLocaleString()}<br>
    <strong>Total Deduction:</strong> Rs ${totalDeduction.toLocaleString()}<br>
    <hr>
    Taxable Income: Rs ${taxableIncome.toLocaleString()}<br>
    <strong>Total Tax Payable:</strong> Rs ${Math.round(tax).toLocaleString()}<br>
    <hr>
    <strong>Net Annual Income After Tax:</strong> Rs ${Math.round(netIncome).toLocaleString()}<br>
    <strong>Net Monthly Income:</strong> Rs ${(netIncome / 12).toFixed(0).toLocaleString()}
  `;
}
