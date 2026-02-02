import type {
  CaculateResult,
  InvestmentDataType,
  InvestmentResultType,
} from "../models";

const caculateInvestment = ({
  initialAmount,
  annualContribution,
  expectedReturn,
  duration,
}: InvestmentDataType): CaculateResult => {
  if (initialAmount < 0) {
    return "Initial investment amount must be at leat zero";
  }

  if (duration <= 0) {
    return "No valid amount of years provided!";
  }

  if (expectedReturn <= 0) {
    return "Expected Returnn must as least zero";
  }

  let total = initialAmount;
  let totalContributions = 0;
  let totalInterestEarned = 0;

  const annualResults: InvestmentResultType[] = [];

  for (let i = 0; i < duration; i++) {
    total = total * (1 + expectedReturn);
    totalInterestEarned = total - totalContributions - initialAmount;
    totalContributions = totalContributions + annualContribution;
    total = total + annualContribution;

    annualResults.push({
      year: `Year ${i + 1}`,
      totalAmount: total,
      totalInterestEarned,
      totalContributions,
    });
  }

  return annualResults;
};

const printResults = (results: CaculateResult) => {
  if (typeof results === "string") {
    console.log(results);
    return;
  }

  for (const yearRndResult of results) {
    console.log(yearRndResult.year);
    console.log(`Total: ${yearRndResult.totalAmount.toFixed(0)}`);
    console.log(
      `Total Contributions: ${yearRndResult.totalContributions.toFixed(0)}`
    );
    console.log(
      `Total totalInterestEarned: ${yearRndResult.totalInterestEarned.toFixed(
        0
      )}`
    );

    console.log("--------------------------------------");
  }
};

const investmentData: InvestmentDataType = {
  initialAmount: 1000,
  annualContribution: 500,
  expectedReturn: 0.08,
  duration: 10,
};

const results = caculateInvestment(investmentData);
printResults(results);
