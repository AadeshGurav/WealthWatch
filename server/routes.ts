import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertExpenseSchema, insertCategorySchema, insertBudgetSchema } from "@shared/schema";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup authentication middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });
  // Categories
  app.get("/api/categories", async (req, res) => {
    try {
      const categories = await storage.getCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  app.post("/api/categories", async (req, res) => {
    try {
      const categoryData = insertCategorySchema.parse(req.body);
      const category = await storage.createCategory(categoryData);
      res.json(category);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid category data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create category" });
      }
    }
  });

  // Expenses
  app.get("/api/expenses", async (req, res) => {
    try {
      const expenses = await storage.getExpenses();
      res.json(expenses);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch expenses" });
    }
  });

  app.post("/api/expenses", async (req, res) => {
    try {
      const expenseData = insertExpenseSchema.parse(req.body);
      const expense = await storage.createExpense(expenseData);
      res.json(expense);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid expense data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create expense" });
      }
    }
  });

  app.put("/api/expenses/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const expenseData = insertExpenseSchema.partial().parse(req.body);
      const expense = await storage.updateExpense(id, expenseData);
      
      if (!expense) {
        res.status(404).json({ message: "Expense not found" });
        return;
      }
      
      res.json(expense);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid expense data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to update expense" });
      }
    }
  });

  app.delete("/api/expenses/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.deleteExpense(id);
      
      if (!success) {
        res.status(404).json({ message: "Expense not found" });
        return;
      }
      
      res.json({ message: "Expense deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete expense" });
    }
  });

  // Analytics
  app.get("/api/analytics/spending-by-category", async (req, res) => {
    try {
      const { startDate, endDate } = req.query;
      
      const start = startDate ? new Date(startDate as string) : new Date(new Date().getFullYear(), new Date().getMonth(), 1);
      const end = endDate ? new Date(endDate as string) : new Date();
      
      const spending = await storage.getSpendingByCategory(start, end);
      res.json(spending);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch spending analytics" });
    }
  });

  app.get("/api/analytics/total-spending", async (req, res) => {
    try {
      const { startDate, endDate } = req.query;
      
      const start = startDate ? new Date(startDate as string) : new Date(new Date().getFullYear(), new Date().getMonth(), 1);
      const end = endDate ? new Date(endDate as string) : new Date();
      
      const total = await storage.getTotalSpending(start, end);
      res.json({ total });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch total spending" });
    }
  });

  // Budgets
  app.get("/api/budgets", async (req, res) => {
    try {
      const budgets = await storage.getBudgets();
      res.json(budgets);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch budgets" });
    }
  });

  app.post("/api/budgets", async (req, res) => {
    try {
      const budgetData = insertBudgetSchema.parse(req.body);
      const budget = await storage.createBudget(budgetData);
      res.json(budget);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid budget data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create budget" });
      }
    }
  });

  // Mock sync endpoints
  app.post("/api/sync/bank", async (req, res) => {
    try {
      // Simulate bank sync - return mock pending transactions
      const mockTransactions = [
        {
          description: "Swiggy Order",
          amount: "450.00",
          categoryId: null,
          source: "bank",
          isConfirmed: false,
          suggestedCategory: "Food & Dining"
        },
        {
          description: "Metro Card Recharge", 
          amount: "500.00",
          categoryId: null,
          source: "bank",
          isConfirmed: false,
          suggestedCategory: "Transportation"
        },
        {
          description: "Unknown Transaction",
          amount: "120.00", 
          categoryId: null,
          source: "bank",
          isConfirmed: false,
          suggestedCategory: "Uncategorized"
        }
      ];
      
      res.json(mockTransactions);
    } catch (error) {
      res.status(500).json({ message: "Failed to sync bank transactions" });
    }
  });

  app.post("/api/sync/upi", async (req, res) => {
    try {
      // Simulate UPI sync - return mock pending transactions
      const mockTransactions = [
        {
          description: "PhonePe to Coffee Shop",
          amount: "250.00",
          categoryId: null,
          source: "upi", 
          isConfirmed: false,
          suggestedCategory: "Food & Dining"
        }
      ];
      
      res.json(mockTransactions);
    } catch (error) {
      res.status(500).json({ message: "Failed to sync UPI transactions" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
