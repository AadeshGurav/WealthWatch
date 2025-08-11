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
          className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all flex-col h-auto"
        >
          <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-2">
            <Plus className="w-5 h-5 text-primary" />
          </div>
          <span className="text-xs font-medium text-charcoal">Add Expense</span>
        </Button>
        
        <Button
          variant="outline"
          onClick={onSyncClick}
          className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all flex-col h-auto"
        >
          <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center mb-2">
            <RefreshCw className="w-5 h-5 text-secondary" />
          </div>
          <span className="text-xs font-medium text-charcoal">Sync Banks</span>
        </Button>
        
        <Button
          variant="outline"
          className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all flex-col h-auto"
        >
          <div className="w-10 h-10 bg-alert/10 rounded-xl flex items-center justify-center mb-2">
            <BarChart3 className="w-5 h-5 text-alert" />
          </div>
          <span className="text-xs font-medium text-charcoal">Reports</span>
        </Button>
        
        <Button
          variant="outline"
          className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all flex-col h-auto"
        >
          <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center mb-2">
            <Target className="w-5 h-5 text-purple-600" />
          </div>
          <span className="text-xs font-medium text-charcoal">Budget</span>
        </Button>
      </div>
    </div>
  );
}
