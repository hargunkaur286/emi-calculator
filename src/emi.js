export function monthlyEmi(principal, annualRate, months) {
  const r = annualRate / 1200;
  if (r === 0) return principal / months;
  const f = Math.pow(1 + r, months);
  return (principal * r * f) / (f - 1);
}

// Month-by-month split of each payment into interest and principal.
export function buildSchedule(principal, annualRate, months, start) {
  const r = annualRate / 1200;
  const emi = monthlyEmi(principal, annualRate, months);
  const rows = [];
  let balance = principal;
  for (let i = 0; i < months; i++) {
    const interest = balance * r;
    const towardsPrincipal = i === months - 1 ? balance : emi - interest;
    balance = Math.max(0, balance - towardsPrincipal);
    const date = new Date(start.year, start.month + i, 1);
    rows.push({
      n: i + 1,
      year: date.getFullYear(),
      month: date.getMonth(),
      interest,
      principal: towardsPrincipal,
      payment: interest + towardsPrincipal,
      balance,
    });
  }
  return rows;
}

export function groupByYear(rows, principal) {
  const years = [];
  let paidSoFar = 0;
  for (const row of rows) {
    let y = years[years.length - 1];
    if (!y || y.year !== row.year) {
      y = { year: row.year, principal: 0, interest: 0, payment: 0, months: [] };
      years.push(y);
    }
    y.principal += row.principal;
    y.interest += row.interest;
    y.payment += row.payment;
    y.balance = row.balance;
    y.months.push(row);
  }
  for (const y of years) {
    paidSoFar += y.principal;
    y.paidPct = (paidSoFar / principal) * 100;
  }
  return years;
}
