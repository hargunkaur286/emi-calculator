import { rupees } from "../format.js";

export default function HowItWorks({ example }) {
  return (
    <section id="how" className="section prose">
      <h2>How EMI is worked out</h2>
      <p>
        Banks and NBFCs in India calculate EMI on a reducing balance. Each month, interest is charged only on
        the amount you still owe, so the interest part of your EMI shrinks over time and the principal part grows,
        while the EMI itself stays the same.
      </p>
      <pre className="formula">EMI = P × r × (1 + r)ⁿ / ((1 + r)ⁿ − 1)</pre>
      <p>
        <b>P</b> is the loan amount, <b>r</b> is the monthly interest rate (annual rate ÷ 12 ÷ 100) and <b>n</b> is
        the number of monthly instalments.
      </p>
      {example && (
        <p>
          For your numbers: P = {rupees(example.P)}, r = {example.R}% ÷ 12 = {(example.R / 12).toFixed(4)}% a month,
          n = {example.N}. That gives an EMI of <b>{rupees(example.emi)}</b>.
        </p>
      )}

      <h3>Common questions</h3>
      <details>
        <summary>Why is my bank's EMI slightly different?</summary>
        <p>
          Lenders round the EMI, may count interest from the disbursal date rather than the first of the month,
          and sometimes charge broken-period interest for the first month. Expect a difference of a few rupees.
        </p>
      </details>
      <details>
        <summary>Does this include processing fees or insurance?</summary>
        <p>No. Fees and insurance premiums are usually paid upfront or added to the loan amount. Add them to the loan amount if your lender finances them.</p>
      </details>
      <details>
        <summary>How do I bring the total interest down?</summary>
        <p>
          A shorter tenure or a lower rate both cut the total interest. Part-prepayments early in the loan help the
          most, because that is when most of each EMI is going towards interest.
        </p>
      </details>
    </section>
  );
}
