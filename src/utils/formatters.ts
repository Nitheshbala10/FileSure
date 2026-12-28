
const currencyFormatter =
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

const dateFormatter =
  new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

export function formatCurrency(
  amount: number
): string {

  return currencyFormatter.format(amount);
}

export function formatDate(
  value: string
): string {

  return dateFormatter.format(
    new Date(`${value}T00:00:00Z`)
  );
}
