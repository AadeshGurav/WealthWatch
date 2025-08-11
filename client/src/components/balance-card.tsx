import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";
import { DATE_RANGES } from "@/lib/constants";

export default function BalanceCard() {
  const thisMonth = DATE_RANGES.thisMonth;
  const startDate = thisMonth.startDate();
  const endDate = thisMonth.endDate();

  const { data: totalData } = useQuery<{ total: number }>({
    queryKey: ["/api/analytics/total-spending", { 
      startDate: startDate.toISOString(), 
      endDate: endDate.toISOString() 
    }],
  });

  const totalSpent = totalData?.total || 0;
  const budgetLimit = 20000; // Mock budget
  const budgetLeft = Math.max(budgetLimit - totalSpent, 0);

  // Mock balance data
  const totalBalance = 45280;
  const changePercentage = 12.5;

  return (
    <div className="p-4">
      <Card className="rounded-2xl shadow-sm border border-border theme-transition">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-medium text-muted-foreground">Total Balance</h2>
            <button className="text-xs text-primary font-medium">View Details</button>
          </div>
          
          <div className="mb-4">
            <span className="text-3xl font-bold text-foreground">₹{totalBalance.toLocaleString()}</span>
            <div className="flex items-center mt-1">
              <TrendingUp className="w-4 h-4 text-success mr-1" />
              <span className="text-sm text-success font-medium">
                +{changePercentage}% from last month
              </span>
            </div>
          </div>
          
          {/* Spending Summary */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
            <div>
              <p className="text-xs text-muted-foreground mb-1">This Month</p>
              <p className="text-lg font-semibold text-foreground">₹{totalSpent.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Budget Left</p>
              <p className="text-lg font-semibold text-success">₹{budgetLeft.toLocaleString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
