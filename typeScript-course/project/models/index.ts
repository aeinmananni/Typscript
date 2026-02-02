export type InvestmentDataType = {
  initialAmount: number;
  annualContribution: number;
  expectedReturn: number;
  duration: number;
};

export type InvestmentResultType = {
  year: string;
  totalAmount: number;
  totalContributions: number;
  totalInterestEarned: number;
};

export type CaculateResult = InvestmentResultType[] | string;
