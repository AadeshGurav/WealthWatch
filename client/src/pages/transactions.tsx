import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import BottomNavigation from "@/components/bottom-navigation";
import { Search, Filter, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import type { ExpenseWithCategory } from "@shared/schema";

export default function Transactions() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const { data: expenses = [], isLoading } = useQuery<ExpenseWithCategory[]>({
    queryKey: ["/api/expenses"],
  });

  const { data: categories = [] } = useQuery({
    queryKey: ["/api/categories"],
  });

  const filteredExpenses = expenses.filter(expense => {
    const matchesSearch = expense.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || expense.categoryId === categoryFilter;
    return matchesSearch && matchesCategory;
  });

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

  return (
    <>
      {/* Header */}
      <header className="bg-white shadow-sm p-4 flex items-center space-x-3 sticky top-0 z-40">
        <Link href="/">
          <Button variant="ghost" size="sm" className="p-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <h1 className="text-lg font-semibold text-charcoal flex-1">Transactions</h1>
        <Button variant="ghost" size="sm" className="p-2">
          <Filter className="w-5 h-5" />
        </Button>
      </header>

      <div className="p-4 pb-20">
        {/* Search and Filter */}
        <div className="mb-6 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search transactions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 rounded-2xl border-gray-200"
            />
          </div>
          
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="rounded-2xl border-gray-200">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((category: any) => (
                <SelectItem key={category.id} value={category.id}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Transaction List */}
        {isLoading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 animate-pulse">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-2xl"></div>
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  </div>
                  <div className="h-4 bg-gray-200 rounded w-16"></div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredExpenses.length === 0 ? (
          <Card className="rounded-2xl border-gray-100">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-charcoal mb-2">No transactions found</h3>
              <p className="text-gray-500">
                {searchQuery || categoryFilter !== "all" 
                  ? "Try adjusting your search or filter criteria"
                  : "Start tracking your expenses to see them here"
                }
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-3">
            {filteredExpenses.map((expense) => (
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
                          {expense.isPrivate ? "Hidden Category" : expense.category?.name}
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
                          {expense.source}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      <BottomNavigation />
    </>
  );
}
