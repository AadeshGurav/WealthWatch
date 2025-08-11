import { useState } from "react";
import BalanceCard from "@/components/balance-card";
import QuickActions from "@/components/quick-actions";
import SpendingChart from "@/components/spending-chart";
import RecentTransactions from "@/components/recent-transactions";
import BottomNavigation from "@/components/bottom-navigation";
import FloatingActionButton from "@/components/floating-action-button";
import AddExpenseModal from "@/components/add-expense-modal";
import SyncConfirmationModal from "@/components/sync-confirmation-modal";
import { User, Bell } from "lucide-react";

export default function Home() {
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);
  const [isSyncModalOpen, setIsSyncModalOpen] = useState(false);

  return (
    <>
      {/* Header */}
      <header className="bg-white shadow-sm p-4 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <i className="fas fa-chart-line text-white text-sm"></i>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-charcoal">ExpenseSync</h1>
            <p className="text-xs text-gray-500">Good morning, Alex</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <button className="p-2 rounded-lg hover:bg-gray-50 transition-colors">
            <Bell className="w-5 h-5 text-gray-400" />
          </button>
          <button className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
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
