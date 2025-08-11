import { Button } from "@/components/ui/button";
import { Home, List, BarChart3, Settings } from "lucide-react";
import { Link, useLocation } from "wouter";

export default function BottomNavigation() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/transactions", icon: List, label: "Transactions" },
    { href: "/analytics", icon: BarChart3, label: "Analytics" },
    { href: "/settings", icon: Settings, label: "Settings" },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-100 px-6 py-2">
      <div className="flex items-center justify-around">
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = location === href;
          return (
            <Link key={href} href={href}>
              <Button
                variant="ghost"
                className={`flex flex-col items-center py-2 px-3 rounded-xl h-auto ${
                  isActive ? "bg-primary/10" : "hover:bg-gray-50"
                }`}
              >
                <Icon className={`w-5 h-5 mb-1 ${isActive ? "text-primary" : "text-gray-400"}`} />
                <span className={`text-xs ${isActive ? "text-primary font-medium" : "text-gray-500"}`}>
                  {label}
                </span>
              </Button>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
