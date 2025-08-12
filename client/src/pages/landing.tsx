import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PiggyBank, TrendingUp, Shield, Zap, BarChart3, Target } from "lucide-react";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-background theme-transition">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm theme-transition">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-2xl flex items-center justify-center">
                <PiggyBank className="w-6 h-6 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold text-foreground">ExpenseSync</h1>
            </div>
            <Button onClick={handleLogin} className="rounded-xl">
              Sign In
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <div className="mb-8">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Simply Clever
              <span className="block text-primary">Expense Tracking</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Automatically sync with your bank accounts and UPI platforms. 
              Intelligent categorization and predictive analytics make managing money effortless.
            </p>
            <Button 
              onClick={handleLogin} 
              size="lg" 
              className="rounded-2xl px-8 py-4 text-lg"
            >
              Get Started Free
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            Everything you need to track expenses
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border border-border bg-card theme-transition">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Auto Bank Sync</h3>
                <p className="text-muted-foreground">
                  Seamlessly connect your bank accounts and UPI platforms for automatic transaction import.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border bg-card theme-transition">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Smart Analytics</h3>
                <p className="text-muted-foreground">
                  Interactive charts and insights help you understand your spending patterns.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border bg-card theme-transition">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-info/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-info" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Budget Goals</h3>
                <p className="text-muted-foreground">
                  Set budgets and track progress with intelligent alerts and recommendations.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border bg-card theme-transition">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-warning/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-warning" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Predictive Insights</h3>
                <p className="text-muted-foreground">
                  AI-powered predictions help you plan for future expenses and savings.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border bg-card theme-transition">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-success/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-success" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Private & Secure</h3>
                <p className="text-muted-foreground">
                  Bank-level security with private transaction modes for sensitive expenses.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border bg-card theme-transition">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-destructive/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <PiggyBank className="w-8 h-8 text-destructive" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Multi-Platform</h3>
                <p className="text-muted-foreground">
                  Works seamlessly across mobile and desktop with real-time synchronization.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-2xl">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Ready to take control of your finances?
          </h2>
          <p className="text-muted-foreground mb-8">
            Join thousands of users who have simplified their expense tracking with ExpenseSync.
          </p>
          <Button 
            onClick={handleLogin} 
            size="lg" 
            className="rounded-2xl px-8 py-4 text-lg"
          >
            Start Tracking Expenses
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 backdrop-blur-sm theme-transition py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center">
              <PiggyBank className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-semibold text-foreground">ExpenseSync</span>
          </div>
          <p className="text-muted-foreground">
            Simply clever expense tracking for modern life.
          </p>
        </div>
      </footer>
    </div>
  );
}