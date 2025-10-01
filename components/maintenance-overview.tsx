"use client";

import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { IndianRupee, TrendingUp, Users } from 'lucide-react';

export function MaintenanceOverview() {
  const collectionRate = 85;
  const totalFlats = 120;
  const paidFlats = 105;
  const pendingFlats = 15;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <IndianRupee className="h-5 w-5 text-green-500" />
            <span>Collection Overview</span>
          </CardTitle>
          <CardDescription>
            Monthly maintenance fee collection status
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-r from-green-400 to-blue-500 text-white text-2xl font-bold mb-2"
            >
              {collectionRate}%
            </motion.div>
            <p className="text-sm text-muted-foreground">Collection Rate</p>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Collected</span>
                <span>{paidFlats}/{totalFlats}</span>
              </div>
              <Progress value={collectionRate} className="h-2" />
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <p className="font-bold text-green-600">{paidFlats}</p>
                <p className="text-green-600">Paid</p>
              </div>
              <div className="text-center p-3 bg-orange-50 rounded-lg">
                <p className="font-bold text-orange-600">{pendingFlats}</p>
                <p className="text-orange-600">Pending</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-blue-500" />
            <span>Monthly Trends</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm">January 2024</span>
              <span className="font-bold">₹8,45,000</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">December 2023</span>
              <span className="font-bold text-muted-foreground">₹7,50,000</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">November 2023</span>
              <span className="font-bold text-muted-foreground">₹7,25,000</span>
            </div>
            <div className="pt-2 border-t">
              <p className="text-sm text-green-600 font-medium">
                +12.7% increase from last month
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}