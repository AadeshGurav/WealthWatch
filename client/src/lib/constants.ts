export const DEFAULT_CATEGORIES = [
  { name: "Food & Dining", color: "hsl(210, 40%, 50%)", icon: "fas fa-utensils" },
  { name: "Transportation", color: "hsl(145, 20%, 55%)", icon: "fas fa-bus" },
  { name: "Entertainment", color: "hsl(25, 30%, 65%)", icon: "fas fa-gamepad" },
  { name: "Shopping", color: "hsl(200, 25%, 60%)", icon: "fas fa-shopping-bag" },
  { name: "Bills & Utilities", color: "hsl(280, 15%, 65%)", icon: "fas fa-receipt" },
  { name: "Healthcare", color: "hsl(350, 50%, 60%)", icon: "fas fa-medkit" },
  { name: "Private", color: "hsl(215, 15%, 70%)", icon: "fas fa-lock" },
];

export const CHART_COLORS = [
  "hsl(210, 40%, 50%)", // Calming blue - reduces heart rate and blood pressure
  "hsl(145, 20%, 55%)", // Sage green - nature-inspired, restorative  
  "hsl(25, 30%, 65%)",  // Warm earth tone - grounding and stable
  "hsl(200, 25%, 60%)", // Soft teal - calming and professional
  "hsl(280, 15%, 65%)", // Muted lavender - gentle and soothing
  "hsl(350, 50%, 60%)", // Soft coral - less aggressive than red
  "hsl(215, 15%, 70%)", // Neutral gray - reduces cognitive load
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
