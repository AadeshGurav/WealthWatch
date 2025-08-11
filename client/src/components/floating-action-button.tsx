import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface FloatingActionButtonProps {
  onClick: () => void;
}

export default function FloatingActionButton({ onClick }: FloatingActionButtonProps) {
  return (
    <Button
      onClick={onClick}
      className="fixed bottom-20 right-6 w-14 h-14 bg-primary rounded-full shadow-lg hover:bg-primary/90 transition-all hover:scale-110 p-0 theme-transition z-30"
    >
      <Plus className="w-6 h-6 text-primary-foreground" />
    </Button>
  );
}
