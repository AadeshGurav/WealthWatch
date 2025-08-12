import { useState } from "react";
import BalanceCard from "@/components/balance-card";
import QuickActions from "@/components/quick-actions";
import SpendingChart from "@/components/spending-chart";
import RecentTransactions from "@/components/recent-transactions";
import BottomNavigation from "@/components/bottom-navigation";
import FloatingActionButton from "@/components/floating-action-button";
import AddExpenseModal from "@/components/add-expense-modal";
import SyncConfirmationModal from "@/components/sync-confirmation-modal";
import UserHeader from "@/components/user-header";

export default function Home() {
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);
  const [isSyncModalOpen, setIsSyncModalOpen] = useState(false);

  return (
    <>
      {/* Header */}
      <UserHeader />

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
