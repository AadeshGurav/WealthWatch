export const DEFAULT_CATEGORIES = [
  { name: "Food & Dining", color: "#6C5CE7", icon: "fas fa-utensils" },
  { name: "Transportation", color: "#00B894", icon: "fas fa-bus" },
  { name: "Entertainment", color: "#E17055", icon: "fas fa-gamepad" },
  { name: "Shopping", color: "#FDCB6E", icon: "fas fa-shopping-bag" },
  { name: "Bills & Utilities", color: "#A29BFE", icon: "fas fa-receipt" },
  { name: "Healthcare", color: "#FD79A8", icon: "fas fa-medkit" },
  { name: "Private", color: "#95A5A6", icon: "fas fa-lock" },
];

export const CHART_COLORS = [
  "#6C5CE7", // Primary purple
  "#00B894", // Secondary mint green  
  "#E17055", // Alert coral
  "#FDCB6E", // Yellow
  "#A29BFE", // Light purple
  "#FD79A8", // Pink
  "#95A5A6", // Anonymous grey
];

export const DATE_RANGES = {
  thisWeek: {
    label: "This Week",
    startDate: () => {
      const now = new Date();
      const start = new Date(now);
      start.setDate(now.getDate() - now.getDay());
      start.setHours(0, 0, 0, 0);
      return start;
    },
    endDate: () => new Date(),
  },
  thisMonth: {
    label: "This Month", 
    startDate: () => {
      const now = new Date();
      return new Date(now.getFullYear(), now.getMonth(), 1);
    },
    endDate: () => new Date(),
  },
  thisYear: {
    label: "This Year",
    startDate: () => new Date(new Date().getFullYear(), 0, 1),
    endDate: () => new Date(),
  },
};
