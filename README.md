# EMI-calculator

A loan EMI calculator built for Credit Samadhan. Enter the loan amount, interest rate and tenure, and it shows the monthly EMI, the total interest and the total amount you pay back. There are presets for home, car and personal loans, and a repayment schedule by year that opens up into months.

The EMI uses the standard reducing-balance formula that Indian banks use:

```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

where P is the loan amount, r is the monthly rate (annual rate / 12 / 100) and n is the number of months. A 0% rate is handled separately as P / n.

Accepted inputs: amount from ₹10,000 to ₹10 crore, rate from 0% to 50%, and tenure from 1 month to 40 years (in years or months, as long as it comes to a whole number of months).

## Running it

Needs Node 18 or newer.

```
npm install
npm run dev
```

`npm run build` puts a static build in `dist/`, which can go on any static host.

## Where things are

`src/App.jsx` is the page. The maths is in `src/emi.js`, input checks are in `src/validate.js`, and the pieces of the page are in `src/components/`. All styling is in `src/styles.css`.

Results are estimates. A lender's figures can differ by a few rupees because of rounding and how the first month's interest is charged.
