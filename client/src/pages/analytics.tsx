import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import BottomNavigation from "@/components/bottom-navigation";
import { ArrowLeft, TrendingUp, Target } from "lucide-react";
import { Link } from "wouter";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { CHART_COLORS, DATE_RANGES } from "@/lib/constants";
import type { CategoryWithTotal } from "@shared/schema";

export default function Analytics() {
  const [dateRange, setDateRange] = useState("thisMonth");

  const currentRange = DATE_RANGES[dateRange as keyof typeof DATE_RANGES];
  const startDate = currentRange.startDate();
  const endDate = currentRange.endDate();

  const { data: spendingData = [], isLoading } = useQuery<CategoryWithTotal[]>({
    queryKey: ["/api/analytics/spending-by-category", { 
      startDate: startDate.toISOString(), 
      endDate: endDate.toISOString() 
    }],
  });

  const { data: totalData, isLoading: totalLoading } = useQuery<{ total: number }>({
    queryKey: ["/api/analytics/total-spending", { 
      startDate: startDate.toISOString(), 
      endDate: endDate.toISOString() 
    }],
  });

  const chartData = spendingData.map((item, index) => ({
    ...item,
    color: CHART_COLORS[index % CHART_COLORS.length]
  }));

  const totalSpending = totalData?.total || 0;

  // Mock budget data
  const budgetLimit = 20000;
  const budgetUsed = totalSpending;
  const budgetPercentage = Math.min((budgetUsed / budgetLimit) * 100, 100);

  return (
    <>
      {/* Header */}
      <header className="bg-white shadow-sm p-4 flex items-center space-x-3 sticky top-0 z-40">
        <Link href="/">
          <Button variant="ghost" size="sm" className="p-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <h1 className="text-lg font-semibold text-charcoal flex-1">Analytics</h1>
        <Select value={dateRange} onValueChange={setDateRange}>
          <SelectTrigger className="w-32 border-0 focus:ring-0">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(DATE_RANGES).map(([key, range]) => (
              <SelectItem key={key} value={key}>
                {range.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </header>

      <div className="p-4 pb-20 space-y-6">
        {/* Spending Overview */}
        <Card className="rounded-2xl border-gray-100">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-charcoal">
                Spending Overview
              </CardTitle>
              <div className="flex items-center text-secondary">
                <TrendingUp className="w-4 h-4 mr-1" />
                <span className="text-sm font-medium">
                  {budgetPercentage > 100 ? "Over Budget" : "On Track"}
                </span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {isLoading || totalLoading ? (
              <div className="h-48 bg-gray-100 rounded-lg animate-pulse mb-4"></div>
            ) : (
              <>
                <div className="h-48 mb-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={5}
                        dataKey="total"
                      >
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value: number) => [`₹${value.toFixed(0)}`, 'Amount']} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                {/* Category Breakdown */}
                <div className="space-y-3">
                  {chartData.map((category) => (
                    <div key={category.id} className="flex items-center justify-between py-2">
                      <div className="flex items-center space-x-3">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: category.color }}
                        ></div>
                        <span className="text-sm font-medium text-charcoal">
                          {category.name}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-sm font-semibold text-charcoal">
                          ₹{category.total.toFixed(0)}
                        </span>
                        <p className="text-xs text-gray-500">{category.percentage}%</p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Budget Progress */}
        <Card className="rounded-2xl border-gray-100">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-charcoal">
                Budget Progress
              </CardTitle>
              <Target className="w-5 h-5 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">
                  ₹{budgetUsed.toFixed(0)} of ₹{budgetLimit.toFixed(0)}
                </span>
                <span className={`text-sm font-medium ${
                  budgetPercentage > 100 ? 'text-alert' : 'text-secondary'
                }`}>
                  {budgetPercentage.toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className={`h-3 rounded-full transition-all duration-300 ${
                    budgetPercentage > 100 ? 'bg-alert' : 'bg-secondary'
                  }`}
                  style={{ width: `${Math.min(budgetPercentage, 100)}%` }}
                ></div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
              <div>
                <p className="text-xs text-gray-500 mb-1">Remaining</p>
                <p className={`text-lg font-semibold ${
                  budgetLimit - budgetUsed < 0 ? 'text-alert' : 'text-secondary'
                }`}>
                  ₹{Math.max(budgetLimit - budgetUsed, 0).toFixed(0)}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Daily Average</p>
                <p className="text-lg font-semibold text-charcoal">
                  ₹{(budgetUsed / new Date().getDate()).toFixed(0)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Spending Trend */}
        <Card className="rounded-2xl border-gray-100">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-charcoal">
              Spending Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="name" 
                    tick={{ fontSize: 12 }}
                    angle={-45}
                    textAnchor="end"
                    height={60}
                  />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip formatter={(value: number) => [`₹${value.toFixed(0)}`, 'Amount']} />
                  <Bar dataKey="total" fill="#6C5CE7" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <BottomNavigation />
    </>
  );
}
