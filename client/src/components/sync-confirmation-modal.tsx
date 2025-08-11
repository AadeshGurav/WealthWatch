import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { RefreshCw } from "lucide-react";

interface SyncConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface MockTransaction {
  description: string;
  amount: string;
  categoryId: string | null;
  source: string;
  isConfirmed: boolean;
  suggestedCategory: string;
}

export default function SyncConfirmationModal({ isOpen, onClose }: SyncConfirmationModalProps) {
  const { toast } = useToast();
  const [selectedTransactions, setSelectedTransactions] = useState<number[]>([0, 1]);

  // Mock transactions that would come from bank/UPI sync
  const mockTransactions: MockTransaction[] = [
    {
      description: "Swiggy Order",
      amount: "450.00",
      categoryId: null,
      source: "bank",
      isConfirmed: false,
      suggestedCategory: "Food & Dining"
    },
    {
      description: "Metro Card Recharge",
      amount: "500.00",
      categoryId: null,
      source: "bank", 
      isConfirmed: false,
      suggestedCategory: "Transportation"
    },
    {
      description: "Unknown Transaction",
      amount: "120.00",
      categoryId: null,
      source: "bank",
      isConfirmed: false,
      suggestedCategory: "Uncategorized"
    }
  ];

  const confirmSyncMutation = useMutation({
    mutationFn: async () => {
      // In a real app, this would create the selected transactions
      const promises = selectedTransactions.map(index => {
        const transaction = mockTransactions[index];
        return apiRequest("POST", "/api/expenses", {
          ...transaction,
          isConfirmed: true
        });
      });
      return Promise.all(promises);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/expenses"] });
      queryClient.invalidateQueries({ queryKey: ["/api/analytics/spending-by-category"] });
      queryClient.invalidateQueries({ queryKey: ["/api/analytics/total-spending"] });
      toast({
        title: "Transactions synced successfully",
        description: `${selectedTransactions.length} transaction(s) have been added.`,
      });
      setSelectedTransactions([]);
      onClose();
    },
    onError: () => {
      toast({
        title: "Sync failed",
        description: "Failed to sync transactions. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleTransactionToggle = (index: number) => {
    setSelectedTransactions(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const handleConfirmAll = () => {
    confirmSyncMutation.mutate();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-sm mx-auto rounded-3xl p-6">
        <DialogHeader className="text-center mb-6">
          <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <RefreshCw className="w-8 h-8 text-secondary" />
          </div>
          <DialogTitle className="text-xl font-semibold text-charcoal mb-2">
            New Transactions Found
          </DialogTitle>
          <p className="text-sm text-gray-500">
            We found {mockTransactions.length} new transactions from your linked accounts. Please confirm to add them.
          </p>
        </DialogHeader>

        <div className="space-y-3 mb-6">
          {mockTransactions.map((transaction, index) => (
            <div key={index} className="flex items-center justify-between p-3 border border-gray-100 rounded-2xl">
              <div className="flex items-center space-x-3">
                <Checkbox
                  checked={selectedTransactions.includes(index)}
                  onCheckedChange={() => handleTransactionToggle(index)}
                  className="rounded border-gray-300"
                />
                <div>
                  <p className="font-medium text-sm text-charcoal">{transaction.description}</p>
                  <p className="text-xs text-gray-500">{transaction.suggestedCategory}</p>
                </div>
              </div>
              <span className="font-semibold text-charcoal">₹{transaction.amount}</span>
            </div>
          ))}
        </div>

        <div className="flex space-x-3">
          <Button
            variant="outline"
            onClick={onClose}
            className="flex-1 py-3 rounded-2xl border-gray-200 font-semibold text-charcoal hover:bg-gray-50"
          >
            Review Later
          </Button>
          <Button
            onClick={handleConfirmAll}
            disabled={selectedTransactions.length === 0 || confirmSyncMutation.isPending}
            className="flex-1 py-3 rounded-2xl bg-secondary font-semibold text-white hover:bg-secondary/90"
          >
            {confirmSyncMutation.isPending ? "Syncing..." : `Confirm ${selectedTransactions.length}`}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
