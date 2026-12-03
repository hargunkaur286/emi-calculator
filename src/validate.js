export const LIMITS = {
  amount: { min: 10000, max: 100000000 },
  rate: { min: 0, max: 50 },
  months: { min: 1, max: 480 },
};

function toNumber(raw) {
  const s = String(raw).replace(/,/g, "").trim();
  if (s === "") return { empty: true };
  if (!/^\d+(\.\d+)?$/.test(s)) return { invalid: true };
  return { value: Number(s) };
}

export function checkAmount(raw) {
  const n = toNumber(raw);
  if (n.empty) return { error: "Enter the loan amount." };
  if (n.invalid) return { error: "Use numbers only." };
  if (n.value < LIMITS.amount.min || n.value > LIMITS.amount.max)
    return { error: "Enter an amount between ₹10,000 and ₹10,00,00,000." };
  return { value: n.value };
}

export function checkRate(raw) {
  const n = toNumber(raw);
  if (n.empty) return { error: "Enter the interest rate." };
  if (n.invalid) return { error: "Use numbers only." };
  if (n.value > LIMITS.rate.max) return { error: "Enter a rate between 0% and 50%." };
  return { value: n.value };
}

export function checkTenure(raw, unit) {
  const n = toNumber(raw);
  if (n.empty) return { error: "Enter the loan tenure." };
  if (n.invalid) return { error: "Use numbers only." };
  const months = unit === "yr" ? n.value * 12 : n.value;
  if (Math.abs(months - Math.round(months)) > 1e-9)
    return { error: unit === "yr" ? "Tenure has to work out to whole months (e.g. 2.5 years)." : "Enter whole months." };
  if (months < LIMITS.months.min || months > LIMITS.months.max)
    return { error: unit === "yr" ? "Enter a tenure between 1 month and 40 years." : "Enter a tenure between 1 and 480 months." };
  return { value: Math.round(months) };
}
