"use client";

import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Activity } from 'lucide-react';

const activities = [
  {
    type: "payment",
    user: "Rajesh Kumar",
    flat: "A-101",
    action: "Paid maintenance fee",
    amount: "₹5,000",
    time: "2 hours ago",
    status: "success"
  },
  {
    type: "complaint",
    user: "Priya Sharma",
    flat: "B-205",
    action: "Reported lift issue",
    time: "4 hours ago",
    status: "pending"
  },
  {
    type: "visitor",
    user: "Security Guard",
    action: "Approved visitor entry",
    details: "Delivery person for C-303",
    time: "6 hours ago",
    status: "info"
  },
  {
    type: "notice",
    user: "Society Admin",
    action: "Posted new notice",
    details: "Water tank cleaning schedule",
    time: "1 day ago",
    status: "info"
  },
  {
    type: "payment",
    user: "Amit Patel",
    flat: "C-303",
    action: "Payment reminder sent",
    time: "1 day ago",
    status: "warning"
  }
];

export function RecentActivities() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Activity className="h-5 w-5 text-blue-500" />
          <span>Recent Activities</span>
        </CardTitle>
        <CardDescription>
          Latest updates and activities in your society
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center space-x-4 p-3 rounded-lg border"
            >
              <Avatar className="h-8 w-8">
                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${activity.user}`} />
                <AvatarFallback className="text-xs">
                  {activity.user.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">
                  {activity.user} {activity.flat && `(${activity.flat})`}
                </p>
                <p className="text-sm text-muted-foreground">
                  {activity.action}
                  {activity.amount && ` - ${activity.amount}`}
                  {activity.details && ` - ${activity.details}`}
                </p>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
              <Badge 
                variant={
                  activity.status === 'success' ? 'default' : 
                  activity.status === 'warning' ? 'secondary' : 
                  activity.status === 'pending' ? 'destructive' : 'outline'
                }
              >
                {activity.status}
              </Badge>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}