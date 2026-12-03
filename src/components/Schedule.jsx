import { Fragment, useState } from "react";
import { rupees, MONTHS } from "../format.js";

export default function Schedule({ years, start, onStartChange }) {
  const [open, setOpen] = useState(() => new Set());
  const toggle = (y) =>
    setOpen((s) => {
      const next = new Set(s);
      next.has(y) ? next.delete(y) : next.add(y);
      return next;
    });

  const startValue = `${start.year}-${String(start.month + 1).padStart(2, "0")}`;

  return (
    <section id="schedule" className="section">
      <div className="section-head">
        <h2>Repayment schedule</h2>
        <label className="start-month">
          First EMI in
          <input
            type="month"
            value={startValue}
            onChange={(e) => {
              const [y, m] = e.target.value.split("-").map(Number);
              if (y && m) onStartChange({ year: y, month: m - 1 });
            }}
          />
        </label>
      </div>

      {!years ? (
        <p className="muted">The schedule shows up once the loan details above are valid.</p>
      ) : (
        <div className="table-wrap">
          <table className="schedule">
            <thead>
              <tr>
                <th scope="col">Year</th>
                <th scope="col">Principal</th>
                <th scope="col">Interest</th>
                <th scope="col">Total paid</th>
                <th scope="col">Balance</th>
                <th scope="col">Loan paid</th>
              </tr>
            </thead>
            <tbody>
              {years.map((y) => {
                const isOpen = open.has(y.year);
                return (
                  <Fragment key={y.year}>
                    <tr className="year-row">
                      <th scope="row">
                        <button type="button" onClick={() => toggle(y.year)} aria-expanded={isOpen}>
                          <span className={`caret${isOpen ? " open" : ""}`} aria-hidden="true" />
                          {y.year}
                        </button>
                      </th>
                      <td>{rupees(y.principal)}</td>
                      <td>{rupees(y.interest)}</td>
                      <td>{rupees(y.payment)}</td>
                      <td>{rupees(y.balance)}</td>
                      <td>{y.paidPct.toFixed(1)}%</td>
                    </tr>
                    {isOpen &&
                      y.months.map((m) => (
                        <tr className="month-row" key={m.n}>
                          <th scope="row">{MONTHS[m.month]}</th>
                          <td>{rupees(m.principal)}</td>
                          <td>{rupees(m.interest)}</td>
                          <td>{rupees(m.payment)}</td>
                          <td>{rupees(m.balance)}</td>
                          <td />
                        </tr>
                      ))}
                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
