export type Example = {
  id: "example-a" | "example-b" | "example-c";
  label: string;
  tickets: number;
  months: number;
  monthlyContribution: number;
  illustrativeDiscount: number;
  summary: string;
};

export const examples: Example[] = [
  {
    id: "example-a",
    label: "Example A",
    tickets: 20,
    months: 20,
    monthlyContribution: 5000,
    illustrativeDiscount: 12000,
    summary: "A 20-ticket illustration over 20 months."
  },
  {
    id: "example-b",
    label: "Example B",
    tickets: 25,
    months: 25,
    monthlyContribution: 4000,
    illustrativeDiscount: 10000,
    summary: "A 25-ticket illustration over 25 months."
  },
  {
    id: "example-c",
    label: "Example C",
    tickets: 20,
    months: 20,
    monthlyContribution: 10000,
    illustrativeDiscount: 24000,
    summary: "A 20-ticket illustration with a higher monthly contribution."
  }
];

export function getExample(id: string): Example | undefined {
  return examples.find((example) => example.id === id);
}

export function calculateGross(tickets: number, monthlyContribution: number): number {
  return tickets * monthlyContribution;
}

export function calculateNet(gross: number, discount: number): number {
  return gross - discount;
}

export function calculateAlternativeDiscount(discount: number): number {
  return discount / 2;
}

export function formatRupees(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}
