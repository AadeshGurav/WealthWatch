import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { CHART_COLORS, DATE_RANGES } from "@/lib/constants";
import type { CategoryWithTotal } from "@shared/schema";

export default function SpendingChart() {
  const [period, setPeriod] = useState("thisMonth");

  const currentRange = DATE_RANGES[period as keyof typeof DATE_RANGES];
  const startDate = currentRange.startDate();
  const endDate = currentRange.endDate();

  const { data: spendingData = [], isLoading } = useQuery<CategoryWithTotal[]>({
    queryKey: ["/api/analytics/spending-by-category", { 
      startDate: startDate.toISOString(), 
      endDate: endDate.toISOString() 
    }],
  });

  const chartData = spendingData.slice(0, 6).map((item, index) => ({
    ...item,
    color: CHART_COLORS[index % CHART_COLORS.length]
  }));

  return (
    <div className="px-4 mb-6">
      <Card className="rounded-2xl shadow-sm border border-gray-100">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-charcoal">Spending Overview</h3>
            <Select value={period} onValueChange={setPeriod}>
              <SelectTrigger className="w-28 text-sm border-0 focus:ring-0">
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
          </div>
          
          {isLoading ? (
            <div className="h-48 bg-gray-100 rounded-lg animate-pulse mb-4"></div>
          ) : (
            <div className="h-48 mb-4">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={2}
                    dataKey="total"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
          
          {/* Category Breakdown */}
          <div className="space-y-2">
            {chartData.map((category) => (
              <div key={category.id} className="flex items-center justify-between py-2">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: category.color }}
                  ></div>
                  <span className="text-sm font-medium text-charcoal">{category.name}</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-semibold text-charcoal">₹{category.total.toFixed(0)}</span>
                  <p className="text-xs text-gray-500">{category.percentage}%</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
