# ClearEMI — Loan EMI Calculator

A responsive React loan EMI calculator built with Vite. Enter a loan amount, annual interest rate and tenure to estimate the monthly EMI, total interest and total repayment.

## Features

- Monthly EMI calculation using the reducing-balance formula.
- Live results as inputs change.
- Validation for empty, negative and out-of-range values.
- Supports a 0% interest rate.
- Principal-versus-interest visual breakdown.
- Responsive layout for desktop and mobile.
- INR formatting using the Indian numbering system.

## Tech stack

- React 18
- Vite
- CSS
- Lucide React icons

## Run locally

You need Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

## EMI formula

For a monthly reducing-balance loan:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

Where:
- `P` is the principal loan amount.
- `r` is the monthly interest rate (annual rate ÷ 12 ÷ 100).
- `n` is the number of monthly instalments (years × 12).

For a 0% interest rate, EMI is simply `P / n`.

## Validation rules

- Loan amount: greater than ₹0 and no more than ₹1,00,00,00,000.
- Annual interest rate: 0% to 100%.
- Tenure: whole number from 1 to 40 years.

## Deploy / share

Push this folder to a GitHub repository, then optionally import that repository into [CodeSandbox](https://codesandbox.io/) or deploy it with [Vercel](https://vercel.com/).

```bash
git init
git add .
git commit -m "Build loan EMI calculator"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/loan-emi-calculator.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username. The repository URL above is a template, not a published link.
