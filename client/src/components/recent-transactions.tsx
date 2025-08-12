import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import type { ExpenseWithCategory } from "@shared/schema";

export default function RecentTransactions() {
  const { data: expenses = [], isLoading } = useQuery<ExpenseWithCategory[]>({
    queryKey: ["/api/expenses"],
  });

  const recentExpenses = expenses
    .sort((a, b) => new Date(b.date!).getTime() - new Date(a.date!).getTime())
    .slice(0, 5);

  const formatDate = (date: Date) => {
    const now = new Date();
    const expenseDate = new Date(date);
    const isToday = expenseDate.toDateString() === now.toDateString();
    const isYesterday = 
      expenseDate.toDateString() === new Date(now.getTime() - 24 * 60 * 60 * 1000).toDateString();

    if (isToday) return "Today";
    if (isYesterday) return "Yesterday";
    return expenseDate.toLocaleDateString();
  };

  if (isLoading) {
    return (
      <div className="px-4 mb-20">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Recent Transactions</h3>
        </div>
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-card rounded-2xl p-4 animate-pulse theme-transition">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-muted rounded-2xl"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-muted rounded w-3/4"></div>
                  <div className="h-3 bg-muted rounded w-1/2"></div>
                </div>
                <div className="h-4 bg-muted rounded w-16"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (recentExpenses.length === 0) {
    return (
      <div className="px-4 mb-20">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-foreground">Recent Transactions</h3>
        </div>
        <Card className="rounded-2xl border border-border theme-transition">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-4">
              <i className="fas fa-receipt text-muted-foreground text-xl"></i>
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">No transactions yet</h3>
            <p className="text-muted-foreground mb-4">Start tracking your expenses to see them here</p>
            <Button className="rounded-xl">Add Your First Expense</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="px-4 mb-20">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-charcoal">Recent Transactions</h3>
        <Link href="/transactions">
          <Button variant="ghost" className="text-sm text-primary font-medium p-0 h-auto">
            View All
          </Button>
        </Link>
      </div>
      
      <div className="space-y-3">
        {recentExpenses.map((expense) => (
          <Card key={expense.id} className="rounded-2xl border-gray-100 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{
                      backgroundColor: expense.isPrivate 
                        ? "#f5f5f5" 
                        : `${expense.category?.color || '#6C5CE7'}20`
                    }}
                  >
                    <i 
                      className={`${expense.category?.icon || 'fas fa-receipt'} ${
                        expense.isPrivate ? 'text-anonymous' : ''
                      }`}
                      style={{
                        color: expense.isPrivate 
                          ? '#95A5A6' 
                          : expense.category?.color || '#6C5CE7'
                      }}
                    ></i>
                  </div>
                  <div>
                    <p className={`font-semibold text-sm ${
                      expense.isPrivate ? 'text-anonymous' : 'text-charcoal'
                    }`}>
                      {expense.isPrivate ? "Private Transaction" : expense.description}
                    </p>
                    <p className={`text-xs ${
                      expense.isPrivate ? 'text-anonymous' : 'text-gray-500'
                    }`}>
                      {expense.isPrivate ? "Hidden Category" : expense.category?.name || "Uncategorized"}
                    </p>
                    <p className="text-xs text-gray-400">
                      {formatDate(expense.date!)}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`font-semibold ${
                    expense.isPrivate ? 'text-anonymous' : 'text-charcoal'
                  }`}>
                    {expense.isPrivate ? "-₹***" : `-₹${expense.amount}`}
                  </span>
                  <div className="flex items-center mt-1">
                    <div 
                      className="w-2 h-2 rounded-full mr-1"
                      style={{
                        backgroundColor: expense.source === 'manual' ? '#6C5CE7' : 
                                       expense.source === 'bank' ? '#00B894' : '#E17055'
                      }}
                    ></div>
                    <span className="text-xs text-gray-500 capitalize">
                      {expense.source === 'bank' ? 'Bank Sync' : 
                       expense.source === 'upi' ? 'UPI Sync' : 'Manual'}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
