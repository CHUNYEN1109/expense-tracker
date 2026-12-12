export const categories = ["food", "housing", "utilities", "transport", "entertainment", "salary", "other"];

// Categories that money is spent from; each gets an envelope.
export const spendingCategories = categories.filter(c => c !== "salary");

// Categories an income can be filed under.
export const incomeCategories = ["salary", "other"];

// One envelope color per category. Text never sits on these colors,
// so they only need to read as distinct from each other and the desk.
export const categoryColors = {
  food: "#E0A93B",
  housing: "#5B7DB1",
  utilities: "#7A9E7E",
  transport: "#8A5A83",
  entertainment: "#C25B7A",
  salary: "#4F8A6B",
  other: "#8C96A3",
};

export const capitalize = (s) => s[0].toUpperCase() + s.slice(1);
