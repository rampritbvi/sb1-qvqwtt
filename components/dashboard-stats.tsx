"use client";

import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Building2, Users, IndianRupee, UserCheck, TriangleAlert as AlertTriangle, TrendingUp } from 'lucide-react';

const stats = [
  {
    title: "Total Flats",
    value: "120",
    change: "+2 this month",
    icon: Building2,
    color: "text-blue-600",
    bgColor: "bg-blue-100"
  },
  {
    title: "Occupied",
    value: "118",
    change: "98.3% occupancy",
    icon: Users,
    color: "text-green-600",
    bgColor: "bg-green-100"
  },
  {
    title: "Monthly Collection",
    value: "₹8,45,000",
    change: "+12% from last month",
    icon: IndianRupee,
    color: "text-orange-600",
    bgColor: "bg-orange-100"
  },
  {
    title: "Pending Payments",
    value: "15",
    change: "12.5% of flats",
    icon: AlertTriangle,
    color: "text-red-600",
    bgColor: "bg-red-100"
  }
];

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={index}
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: index * 0.1 }}
          >
            <Card className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-full ${stat.bgColor}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">
                      {stat.change}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}