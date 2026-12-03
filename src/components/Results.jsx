import { rupees } from "../format.js";

function Donut({ principal, interest }) {
  const r = 54;
  const c = 2 * Math.PI * r;
  const interestLen = (interest / (principal + interest)) * c;
  return (
    <svg className="donut" viewBox="0 0 140 140" role="img"
      aria-label={`Principal ${rupees(principal)}, interest ${rupees(interest)}`}>
      <circle cx="70" cy="70" r={r} fill="none" stroke="var(--principal)" strokeWidth="20" />
      <circle cx="70" cy="70" r={r} fill="none" stroke="var(--interest)" strokeWidth="20"
        strokeDasharray={`${interestLen} ${c}`} transform="rotate(-90 70 70)" />
    </svg>
  );
}

export default function Results({ result, principal }) {
  if (!result) {
    return (
      <aside className="results is-empty" aria-live="polite">
        <p className="results-label">Monthly EMI</p>
        <p className="results-emi">₹ –</p>
        <p className="results-note">Correct the highlighted fields to see your EMI.</p>
      </aside>
    );
  }
  const { emi, interest, total } = result;
  return (
    <aside className="results" aria-live="polite">
      <p className="results-label">Monthly EMI</p>
      <p className="results-emi">{rupees(emi)}</p>
      <table className="results-table">
        <tbody>
          <tr><th scope="row"><i className="key key-principal" />Principal amount</th><td>{rupees(principal)}</td></tr>
          <tr><th scope="row"><i className="key key-interest" />Total interest</th><td>{rupees(interest)}</td></tr>
          <tr className="sum"><th scope="row">Total amount payable</th><td>{rupees(total)}</td></tr>
        </tbody>
      </table>
      <div className="results-chart">
        <Donut principal={principal} interest={interest} />
        <p>
          Interest is <strong>{((interest / total) * 100).toFixed(1)}%</strong> of what you pay back.
        </p>
      </div>
    </aside>
  );
}
