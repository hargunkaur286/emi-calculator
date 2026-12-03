import { useMemo, useState } from "react";
import Field from "./components/Field.jsx";
import Results from "./components/Results.jsx";
import Schedule from "./components/Schedule.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import { checkAmount, checkRate, checkTenure } from "./validate.js";
import { monthlyEmi, buildSchedule, groupByYear } from "./emi.js";
import { grouped } from "./format.js";

const PRESETS = {
  home: { label: "Home loan", amount: "50,00,000", rate: "8.5", tenure: "20", unit: "yr" },
  car: { label: "Car loan", amount: "8,00,000", rate: "9.25", tenure: "5", unit: "yr" },
  personal: { label: "Personal loan", amount: "3,00,000", rate: "12", tenure: "3", unit: "yr" },
};

function nextMonth() {
  const d = new Date();
  return { year: d.getMonth() === 11 ? d.getFullYear() + 1 : d.getFullYear(), month: (d.getMonth() + 1) % 12 };
}

export default function App() {
  const [type, setType] = useState("home");
  const [amount, setAmount] = useState(PRESETS.home.amount);
  const [rate, setRate] = useState(PRESETS.home.rate);
  const [tenure, setTenure] = useState(PRESETS.home.tenure);
  const [unit, setUnit] = useState("yr");
  const [touched, setTouched] = useState({});
  const [start, setStart] = useState(nextMonth);

  const a = checkAmount(amount);
  const r = checkRate(rate);
  const t = checkTenure(tenure, unit);
  const valid = a.value != null && r.value != null && t.value != null;

  const result = useMemo(() => {
    if (!valid) return null;
    const emi = monthlyEmi(a.value, r.value, t.value);
    const total = emi * t.value;
    return { emi, total, interest: total - a.value };
  }, [valid, a.value, r.value, t.value]);

  const years = useMemo(
    () => (valid ? groupByYear(buildSchedule(a.value, r.value, t.value, start), a.value) : null),
    [valid, a.value, r.value, t.value, start]
  );

  // Show an error once the field has been left, or straight away if what's typed can't be right.
  const errorFor = (key, raw, check) =>
    check.error && (touched[key] || String(raw).trim() !== "") ? check.error : "";

  function pickType(key) {
    const p = PRESETS[key];
    setType(key);
    setAmount(p.amount);
    setRate(p.rate);
    setTenure(p.tenure);
    setUnit(p.unit);
    setTouched({});
  }

  function switchUnit(next) {
    if (next === unit) return;
    if (t.value != null) {
      const v = next === "mo" ? t.value : t.value / 12;
      setTenure(String(Number.isInteger(v) ? v : +v.toFixed(2)));
    }
    setUnit(next);
  }

  const tenureRange =
    unit === "yr"
      ? { min: 1, max: 30, step: 1, minLabel: "1 yr", maxLabel: "30 yrs" }
      : { min: 6, max: 360, step: 1, minLabel: "6 mo", maxLabel: "360 mo" };

  return (
    <>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="logo" href="/">
            EMI Calculator
            <small>Credit Samadhan</small>
          </a>
          <nav aria-label="Sections">
            <a href="#calculator">Calculator</a>
            <a href="#schedule">Schedule</a>
            <a href="#how">How it works</a>
          </nav>
        </div>
      </header>

      <main className="wrap">
        <section id="calculator" className="section first">
          <h1>Loan EMI calculator</h1>
          <p className="lede">
            Enter the loan amount, interest rate and tenure to see your monthly EMI, the total interest you will pay
            and a month-by-month repayment schedule.
          </p>

          <div className="tabs" role="tablist" aria-label="Loan type">
            {Object.entries(PRESETS).map(([key, p]) => (
              <button key={key} type="button" role="tab" aria-selected={type === key}
                className={type === key ? "active" : ""} onClick={() => pickType(key)}>
                {p.label}
              </button>
            ))}
          </div>

          <div className="calc">
            <form className="inputs" onSubmit={(e) => e.preventDefault()} noValidate>
              <Field
                id="amount"
                label="Loan amount"
                prefix="₹"
                value={amount}
                onChange={setAmount}
                onBlur={() => {
                  setTouched((s) => ({ ...s, amount: true }));
                  if (a.value != null) setAmount(grouped(a.value));
                }}
                error={errorFor("amount", amount, a)}
                range={{ min: 100000, max: 20000000, step: 50000, value: a.value, minLabel: "₹1 L", maxLabel: "₹2 Cr" }}
                onRange={(v) => setAmount(grouped(v))}
              />
              <Field
                id="rate"
                label="Interest rate (per year)"
                suffix="%"
                value={rate}
                onChange={setRate}
                onBlur={() => setTouched((s) => ({ ...s, rate: true }))}
                error={errorFor("rate", rate, r)}
                range={{ min: 1, max: 20, step: 0.05, value: r.value, minLabel: "1%", maxLabel: "20%" }}
                onRange={(v) => setRate(String(+v.toFixed(2)))}
              />
              <Field
                id="tenure"
                label="Loan tenure"
                value={tenure}
                onChange={setTenure}
                onBlur={() => setTouched((s) => ({ ...s, tenure: true }))}
                error={errorFor("tenure", tenure, t)}
                suffix={
                  <span className="unit-toggle" role="group" aria-label="Tenure unit">
                    <button type="button" aria-pressed={unit === "yr"} onClick={() => switchUnit("yr")}>Yr</button>
                    <button type="button" aria-pressed={unit === "mo"} onClick={() => switchUnit("mo")}>Mo</button>
                  </span>
                }
                range={{ ...tenureRange, value: t.value != null ? (unit === "yr" ? t.value / 12 : t.value) : null }}
                onRange={(v) => setTenure(String(v))}
              />
            </form>

            <Results result={result} principal={a.value} />
          </div>
        </section>

        <Schedule years={years} start={start} onStartChange={setStart} />

        <HowItWorks example={valid ? { P: a.value, R: r.value, N: t.value, emi: result.emi } : null} />
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <p>
            Results are estimates for reducing-balance loans with a fixed rate. Your lender's figures may differ by a
            few rupees because of rounding and how the first month's interest is charged.
          </p>
        </div>
      </footer>
    </>
  );
}
