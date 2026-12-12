const wholeDollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const withCents = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

// Whole amounts read as "$5,000"; anything with cents always shows both
// digits ("$12.50", never "$12.5").
export const formatMoney = (value) =>
  Number.isInteger(value) ? wholeDollars.format(value) : withCents.format(value);

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Dates are stored as "YYYY-MM-DD"; parse the parts directly so the
// day doesn't shift with the viewer's time zone.
export const formatDate = (isoDate) => {
  const [year, month, day] = isoDate.split("-").map(Number);
  return `${MONTHS[month - 1]} ${day}, ${year}`;
};
