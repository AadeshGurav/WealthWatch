import { type Category, type InsertCategory, type Expense, type InsertExpense, type ExpenseWithCategory, type CategoryWithTotal, type Budget, type InsertBudget } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Categories
  getCategories(): Promise<Category[]>;
  getCategoryById(id: string): Promise<Category | undefined>;
  createCategory(category: InsertCategory): Promise<Category>;
  updateCategory(id: string, category: Partial<InsertCategory>): Promise<Category | undefined>;
  deleteCategory(id: string): Promise<boolean>;
  
  // Expenses
  getExpenses(): Promise<ExpenseWithCategory[]>;
  getExpenseById(id: string): Promise<ExpenseWithCategory | undefined>;
  createExpense(expense: InsertExpense): Promise<Expense>;
  updateExpense(id: string, expense: Partial<InsertExpense>): Promise<Expense | undefined>;
  deleteExpense(id: string): Promise<boolean>;
  getExpensesByDateRange(startDate: Date, endDate: Date): Promise<ExpenseWithCategory[]>;
  
  // Analytics
  getSpendingByCategory(startDate: Date, endDate: Date): Promise<CategoryWithTotal[]>;
  getTotalSpending(startDate: Date, endDate: Date): Promise<number>;
  
  // Budgets
  getBudgets(): Promise<Budget[]>;
  createBudget(budget: InsertBudget): Promise<Budget>;
  updateBudget(id: string, budget: Partial<InsertBudget>): Promise<Budget | undefined>;
  deleteBudget(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private categories: Map<string, Category>;
  private expenses: Map<string, Expense>;
  private budgets: Map<string, Budget>;

  constructor() {
    this.categories = new Map();
    this.expenses = new Map();
    this.budgets = new Map();
    this.initializeDefaultCategories();
  }

  private initializeDefaultCategories() {
    const defaultCategories: Omit<Category, 'id'>[] = [
      { name: "Food & Dining", color: "hsl(210, 40%, 50%)", icon: "fas fa-utensils", isCustom: false },
      { name: "Transportation", color: "hsl(145, 20%, 55%)", icon: "fas fa-bus", isCustom: false },
      { name: "Entertainment", color: "hsl(25, 30%, 65%)", icon: "fas fa-gamepad", isCustom: false },
      { name: "Shopping", color: "hsl(200, 25%, 60%)", icon: "fas fa-shopping-bag", isCustom: false },
      { name: "Bills & Utilities", color: "hsl(280, 15%, 65%)", icon: "fas fa-receipt", isCustom: false },
      { name: "Healthcare", color: "hsl(350, 50%, 60%)", icon: "fas fa-medkit", isCustom: false },
      { name: "Private", color: "hsl(215, 15%, 70%)", icon: "fas fa-lock", isCustom: false },
    ];

    defaultCategories.forEach((category) => {
      const id = randomUUID();
      this.categories.set(id, { ...category, id });
    });
  }

  async getCategories(): Promise<Category[]> {
    return Array.from(this.categories.values());
  }

  async getCategoryById(id: string): Promise<Category | undefined> {
    return this.categories.get(id);
  }

  async createCategory(insertCategory: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const category: Category = { ...insertCategory, id };
    this.categories.set(id, category);
    return category;
  }

  async updateCategory(id: string, updateData: Partial<InsertCategory>): Promise<Category | undefined> {
    const existing = this.categories.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updateData };
    this.categories.set(id, updated);
    return updated;
  }

  async deleteCategory(id: string): Promise<boolean> {
    return this.categories.delete(id);
  }

  async getExpenses(): Promise<ExpenseWithCategory[]> {
    const expenses = Array.from(this.expenses.values());
    return expenses.map(expense => ({
      ...expense,
      category: expense.categoryId ? this.categories.get(expense.categoryId) : undefined
    }));
  }

  async getExpenseById(id: string): Promise<ExpenseWithCategory | undefined> {
    const expense = this.expenses.get(id);
    if (!expense) return undefined;
    
    return {
      ...expense,
      category: expense.categoryId ? this.categories.get(expense.categoryId) : undefined
    };
  }

  async createExpense(insertExpense: InsertExpense): Promise<Expense> {
    const id = randomUUID();
    const expense: Expense = {
      ...insertExpense,
      id,
      date: insertExpense.date ? new Date(insertExpense.date) : new Date(),
      isConfirmed: insertExpense.isConfirmed ?? true
    };
    this.expenses.set(id, expense);
    return expense;
  }

  async updateExpense(id: string, updateData: Partial<InsertExpense>): Promise<Expense | undefined> {
    const existing = this.expenses.get(id);
    if (!existing) return undefined;
    
    const updated = { 
      ...existing, 
      ...updateData,
      date: updateData.date ? new Date(updateData.date) : existing.date
    };
    this.expenses.set(id, updated);
    return updated;
  }

  async deleteExpense(id: string): Promise<boolean> {
    return this.expenses.delete(id);
  }

  async getExpensesByDateRange(startDate: Date, endDate: Date): Promise<ExpenseWithCategory[]> {
    const allExpenses = await this.getExpenses();
    return allExpenses.filter(expense => {
      const expenseDate = new Date(expense.date!);
      return expenseDate >= startDate && expenseDate <= endDate;
    });
  }

  async getSpendingByCategory(startDate: Date, endDate: Date): Promise<CategoryWithTotal[]> {
    const expenses = await this.getExpensesByDateRange(startDate, endDate);
    const categoryTotals = new Map<string, number>();
    let totalSpent = 0;

    expenses.forEach(expense => {
      if (expense.categoryId && expense.isConfirmed) {
        const amount = parseFloat(expense.amount);
        totalSpent += amount;
        categoryTotals.set(
          expense.categoryId,
          (categoryTotals.get(expense.categoryId) || 0) + amount
        );
      }
    });

    const result: CategoryWithTotal[] = [];
    for (const [categoryId, total] of categoryTotals.entries()) {
      const category = this.categories.get(categoryId);
      if (category) {
        result.push({
          ...category,
          total,
          percentage: totalSpent > 0 ? Math.round((total / totalSpent) * 100) : 0
        });
      }
    }

    return result.sort((a, b) => b.total - a.total);
  }

  async getTotalSpending(startDate: Date, endDate: Date): Promise<number> {
    const expenses = await this.getExpensesByDateRange(startDate, endDate);
    return expenses
      .filter(expense => expense.isConfirmed)
      .reduce((total, expense) => total + parseFloat(expense.amount), 0);
  }

  async getBudgets(): Promise<Budget[]> {
    return Array.from(this.budgets.values());
  }

  async createBudget(insertBudget: InsertBudget): Promise<Budget> {
    const id = randomUUID();
    const budget: Budget = { ...insertBudget, id };
    this.budgets.set(id, budget);
    return budget;
  }

  async updateBudget(id: string, updateData: Partial<InsertBudget>): Promise<Budget | undefined> {
    const existing = this.budgets.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...updateData };
    this.budgets.set(id, updated);
    return updated;
  }

  async deleteBudget(id: string): Promise<boolean> {
    return this.budgets.delete(id);
  }
}

export const storage = new MemStorage();
