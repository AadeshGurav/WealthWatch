import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import BottomNavigation from "@/components/bottom-navigation";
import { ArrowLeft, Bell, Shield, CreditCard, HelpCircle, LogOut } from "lucide-react";
import { Link } from "wouter";

export default function Settings() {
  return (
    <>
      {/* Header */}
      <header className="bg-white shadow-sm p-4 flex items-center space-x-3 sticky top-0 z-40">
        <Link href="/">
          <Button variant="ghost" size="sm" className="p-2">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <h1 className="text-lg font-semibold text-charcoal flex-1">Settings</h1>
      </header>

      <div className="p-4 pb-20 space-y-6">
        {/* Profile Section */}
        <Card className="rounded-2xl border-gray-100">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center">
                <span className="text-white text-xl font-semibold">A</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-charcoal">Alex Johnson</h3>
                <p className="text-gray-500">alex.johnson@email.com</p>
                <Button variant="outline" size="sm" className="mt-2 rounded-xl">
                  Edit Profile
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="rounded-2xl border-gray-100">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Bell className="w-5 h-5 text-primary" />
              <span>Notifications</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-charcoal">Spending Alerts</p>
                <p className="text-sm text-gray-500">Get notified when you exceed budget limits</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-charcoal">Transaction Sync</p>
                <p className="text-sm text-gray-500">Notify when new transactions are found</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-charcoal">Weekly Reports</p>
                <p className="text-sm text-gray-500">Receive weekly spending summaries</p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        {/* Privacy & Security */}
        <Card className="rounded-2xl border-gray-100">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Shield className="w-5 h-5 text-primary" />
              <span>Privacy & Security</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-charcoal">Face ID / Touch ID</p>
                <p className="text-sm text-gray-500">Use biometrics to unlock the app</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-charcoal">Hide Private Transactions</p>
                <p className="text-sm text-gray-500">Blur amounts in overview screens</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <Button variant="ghost" className="w-full justify-start p-0">
              <p className="font-medium text-charcoal">Change PIN</p>
            </Button>
          </CardContent>
        </Card>

        {/* Connected Accounts */}
        <Card className="rounded-2xl border-gray-100">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CreditCard className="w-5 h-5 text-primary" />
              <span>Connected Accounts</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <span className="text-blue-600 font-semibold text-sm">SBI</span>
                </div>
                <div>
                  <p className="font-medium text-charcoal">State Bank of India</p>
                  <p className="text-sm text-gray-500">****1234</p>
                </div>
              </div>
              <div className="w-2 h-2 bg-secondary rounded-full"></div>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                  <span className="text-purple-600 font-semibold text-sm">PP</span>
                </div>
                <div>
                  <p className="font-medium text-charcoal">PhonePe</p>
                  <p className="text-sm text-gray-500">+91 98765*****</p>
                </div>
              </div>
              <div className="w-2 h-2 bg-secondary rounded-full"></div>
            </div>
            <Separator />
            <Button variant="outline" className="w-full rounded-xl">
              + Connect New Account
            </Button>
          </CardContent>
        </Card>

        {/* Help & Support */}
        <Card className="rounded-2xl border-gray-100">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <HelpCircle className="w-5 h-5 text-primary" />
              <span>Help & Support</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="ghost" className="w-full justify-start p-0">
              <p className="font-medium text-charcoal">FAQ</p>
            </Button>
            <Button variant="ghost" className="w-full justify-start p-0">
              <p className="font-medium text-charcoal">Contact Support</p>
            </Button>
            <Button variant="ghost" className="w-full justify-start p-0">
              <p className="font-medium text-charcoal">Terms of Service</p>
            </Button>
            <Button variant="ghost" className="w-full justify-start p-0">
              <p className="font-medium text-charcoal">Privacy Policy</p>
            </Button>
          </CardContent>
        </Card>

        {/* Sign Out */}
        <Card className="rounded-2xl border-gray-100">
          <CardContent className="p-4">
            <Button variant="ghost" className="w-full justify-start text-alert hover:text-alert hover:bg-alert/10">
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </CardContent>
        </Card>

        {/* App Info */}
        <div className="text-center text-gray-400 text-sm pt-4">
          ExpenseSync v1.0.0
        </div>
      </div>

      <BottomNavigation />
    </>
  );
}
