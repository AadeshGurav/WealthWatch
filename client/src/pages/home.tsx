import { useState } from "react";
import BalanceCard from "@/components/balance-card";
import QuickActions from "@/components/quick-actions";
import SpendingChart from "@/components/spending-chart";
import RecentTransactions from "@/components/recent-transactions";
import BottomNavigation from "@/components/bottom-navigation";
import FloatingActionButton from "@/components/floating-action-button";
import AddExpenseModal from "@/components/add-expense-modal";
import SyncConfirmationModal from "@/components/sync-confirmation-modal";
import { ThemeToggle } from "@/components/theme-toggle";
import { User, Bell } from "lucide-react";

export default function Home() {
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);
  const [isSyncModalOpen, setIsSyncModalOpen] = useState(false);

  return (
    <>
      {/* Header */}
      <header className="bg-card border-b border-border p-4 flex items-center justify-between sticky top-0 z-40 theme-transition">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <i className="fas fa-chart-line text-primary-foreground text-sm"></i>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-foreground">ExpenseSync</h1>
            <p className="text-xs text-muted-foreground">Good morning, Alex</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <ThemeToggle />
          <button className="p-2 rounded-lg hover:bg-muted transition-colors">
            <Bell className="w-5 h-5 text-muted-foreground" />
          </button>
          <button className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-secondary-foreground" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="pb-20">
        <BalanceCard />
        <QuickActions onSyncClick={() => setIsSyncModalOpen(true)} />
        <SpendingChart />
        <RecentTransactions />
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation />

      {/* Floating Action Button */}
      <FloatingActionButton onClick={() => setIsAddExpenseOpen(true)} />

      {/* Modals */}
      <AddExpenseModal
        isOpen={isAddExpenseOpen}
        onClose={() => setIsAddExpenseOpen(false)}
      />
      <SyncConfirmationModal
        isOpen={isSyncModalOpen}
        onClose={() => setIsSyncModalOpen(false)}
      />
    </>
  );
}
