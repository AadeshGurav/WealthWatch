import { Button } from "@/components/ui/button";
import { Plus, RefreshCw, BarChart3, Target } from "lucide-react";

interface QuickActionsProps {
  onSyncClick: () => void;
}

export default function QuickActions({ onSyncClick }: QuickActionsProps) {
  return (
    <div className="px-4 mb-6">
      <div className="grid grid-cols-4 gap-3">
        <Button
          variant="outline"
          className="bg-card rounded-2xl p-4 shadow-sm border border-border hover:shadow-md transition-all flex-col h-auto theme-transition"
        >
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-2">
            <Plus className="w-5 h-5 text-primary" />
          </div>
          <span className="text-xs font-medium text-foreground">Add Expense</span>
        </Button>
        
        <Button
          variant="outline"
          onClick={onSyncClick}
          className="bg-card rounded-2xl p-4 shadow-sm border border-border hover:shadow-md transition-all flex-col h-auto theme-transition"
        >
          <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center mb-2">
            <RefreshCw className="w-5 h-5 text-secondary" />
          </div>
          <span className="text-xs font-medium text-foreground">Sync Banks</span>
        </Button>
        
        <Button
          variant="outline"
          className="bg-card rounded-2xl p-4 shadow-sm border border-border hover:shadow-md transition-all flex-col h-auto theme-transition"
        >
          <div className="w-10 h-10 bg-info/10 rounded-xl flex items-center justify-center mb-2">
            <BarChart3 className="w-5 h-5 text-info" />
          </div>
          <span className="text-xs font-medium text-foreground">Reports</span>
        </Button>
        
        <Button
          variant="outline"
          className="bg-card rounded-2xl p-4 shadow-sm border border-border hover:shadow-md transition-all flex-col h-auto theme-transition"
        >
          <div className="w-10 h-10 bg-warning/10 rounded-xl flex items-center justify-center mb-2">
            <Target className="w-5 h-5 text-warning" />
          </div>
          <span className="text-xs font-medium text-foreground">Budget</span>
        </Button>
      </div>
    </div>
  );
}
