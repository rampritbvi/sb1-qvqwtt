"use client";

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Building2, Users, IndianRupee, Bell, UserCheck, TriangleAlert as AlertTriangle, Calendar, Chrome as Home, Settings } from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'residents', label: 'Residents', icon: Users },
  { id: 'maintenance', label: 'Maintenance', icon: IndianRupee },
  { id: 'notices', label: 'Notices', icon: Bell },
  { id: 'visitors', label: 'Visitors', icon: UserCheck },
  { id: 'complaints', label: 'Complaints', icon: AlertTriangle },
  { id: 'events', label: 'Events', icon: Calendar },
];

export function Navigation({ activeTab, setActiveTab }: NavigationProps) {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center space-x-3">
            <Building2 className="h-6 w-6 text-orange-500" />
            <span className="font-bold text-xl">SocietyConnect</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant={activeTab === item.id ? "default" : "ghost"}
                  onClick={() => setActiveTab(item.id)}
                  className="flex items-center space-x-2"
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Button>
              );
            })}
          </div>

          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden pb-4">
          <div className="grid grid-cols-4 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant={activeTab === item.id ? "default" : "ghost"}
                  onClick={() => setActiveTab(item.id)}
                  className="flex flex-col items-center space-y-1 h-auto py-2"
                  size="sm"
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-xs">{item.label}</span>
                </Button>
              );
            })}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}