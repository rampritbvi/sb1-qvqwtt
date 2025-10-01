"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Building2, Users, IndianRupee, Bell, UserCheck, TriangleAlert as AlertTriangle, Calendar, TrendingUp, Chrome as Home, Shield, MessageSquare, Settings, Plus, CreditCard as Edit, Trash2, Eye } from 'lucide-react';
import { DashboardStats } from '@/components/dashboard-stats';
import { RecentActivities } from '@/components/recent-activities';
import { MaintenanceOverview } from '@/components/maintenance-overview';
import { Navigation } from '@/components/navigation';
import { UserSelector } from '@/components/user-selector';
import { CrudModal } from '@/components/crud-modal';
import { User, fakeUsers, hasPermission } from '@/lib/auth';
import { toast } from 'sonner';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentUser, setCurrentUser] = useState<User>(fakeUsers[0]);
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    mode: 'create' | 'edit' | 'view';
    type: 'resident' | 'notice' | 'visitor' | 'complaint' | 'event';
    data?: any;
  }>({
    isOpen: false,
    mode: 'create',
    type: 'resident',
  });

  // Sample data states
  const [residents, setResidents] = useState([
    { id: 1, name: "Rajesh Kumar", flat: "A-101", status: "Owner", phone: "+91 98765 43210", email: "rajesh@email.com" },
    { id: 2, name: "Priya Sharma", flat: "B-205", status: "Tenant", phone: "+91 87654 32109", email: "priya@email.com" },
    { id: 3, name: "Amit Patel", flat: "C-303", status: "Owner", phone: "+91 76543 21098", email: "amit@email.com" },
    { id: 4, name: "Sunita Gupta", flat: "D-102", status: "Owner", phone: "+91 65432 10987", email: "sunita@email.com" },
    { id: 5, name: "Vikram Singh", flat: "E-401", status: "Tenant", phone: "+91 54321 09876", email: "vikram@email.com" },
    { id: 6, name: "Meera Reddy", flat: "F-204", status: "Owner", phone: "+91 43210 98765", email: "meera@email.com" }
  ]);

  const [notices, setNotices] = useState([
    {
      id: 1,
      title: "Water Tank Cleaning Schedule",
      content: "Water supply will be interrupted on January 15th, 2024 from 10 AM to 4 PM for tank cleaning.",
      date: "2024-01-10",
      priority: "high",
      category: "Maintenance"
    },
    {
      id: 2,
      title: "Diwali Celebration Notice",
      content: "Society Diwali celebrations will be held on November 12th at the community hall. All residents are invited.",
      date: "2024-01-08",
      priority: "medium",
      category: "Events"
    },
    {
      id: 3,
      title: "Parking Rules Update",
      content: "New parking guidelines have been implemented. Please ensure your vehicle is parked in designated areas.",
      date: "2024-01-05",
      priority: "medium",
      category: "Rules"
    }
  ]);

  const [visitors, setVisitors] = useState([
    {
      id: 1,
      name: "Rohit Sharma",
      visiting: "A-101 - Rajesh Kumar",
      time: "10:30",
      status: "Approved",
      phone: "+91 98765 43210"
    },
    {
      id: 2,
      name: "Delivery Person",
      visiting: "B-205 - Priya Sharma",
      time: "14:15",
      status: "Pending",
      phone: "+91 87654 32109"
    },
    {
      id: 3,
      name: "Maintenance Worker",
      visiting: "C-303 - Amit Patel",
      time: "09:00",
      status: "Approved",
      phone: "+91 76543 21098"
    }
  ]);

  const [complaints, setComplaints] = useState([
    {
      id: 1,
      title: "Lift Not Working",
      description: "The lift in Block A is not functioning properly since yesterday.",
      reporter: "Rajesh Kumar - A-101",
      date: "2024-01-12",
      status: "In Progress",
      priority: "High"
    },
    {
      id: 2,
      title: "Water Leakage",
      description: "There is water leakage in the parking area causing inconvenience.",
      reporter: "Priya Sharma - B-205",
      date: "2024-01-11",
      status: "Resolved",
      priority: "Medium"
    },
    {
      id: 3,
      title: "Street Light Not Working",
      description: "The street light near Gate 2 is not working for the past week.",
      reporter: "Amit Patel - C-303",
      date: "2024-01-10",
      status: "Open",
      priority: "Low"
    }
  ]);

  const [events, setEvents] = useState([
    {
      id: 1,
      name: "Republic Day Celebration",
      date: "2024-01-26",
      time: "08:00",
      location: "Society Garden",
      attendees: 45,
      description: "Celebrate Republic Day with flag hoisting and cultural programs."
    },
    {
      id: 2,
      name: "Holi Festival",
      date: "2024-03-13",
      time: "16:00",
      location: "Community Hall",
      attendees: 78,
      description: "Join us for colorful Holi celebrations with music and dance."
    },
    {
      id: 3,
      name: "Annual General Meeting",
      date: "2024-02-15",
      time: "19:00",
      location: "Community Hall",
      attendees: 32,
      description: "Discuss society matters and annual budget planning."
    }
  ]);

  const openModal = (mode: 'create' | 'edit' | 'view', type: 'resident' | 'notice' | 'visitor' | 'complaint' | 'event', data?: any) => {
    setModalState({ isOpen: true, mode, type, data });
  };

  const closeModal = () => {
    setModalState({ ...modalState, isOpen: false });
  };

  const handleSave = (data: any) => {
    const { mode, type } = modalState;
    
    if (mode === 'create') {
      const newId = Date.now();
      const newItem = { ...data, id: newId };
      
      switch (type) {
        case 'resident':
          setResidents([...residents, newItem]);
          break;
        case 'notice':
          setNotices([...notices, { ...newItem, date: new Date().toISOString().split('T')[0] }]);
          break;
        case 'visitor':
          setVisitors([...visitors, newItem]);
          break;
        case 'complaint':
          setComplaints([...complaints, { ...newItem, date: new Date().toISOString().split('T')[0], reporter: `${currentUser.name} - ${currentUser.flat}` }]);
          break;
        case 'event':
          setEvents([...events, { ...newItem, attendees: 0 }]);
          break;
      }
      toast.success(`${type.charAt(0).toUpperCase() + type.slice(1)} created successfully!`);
    } else if (mode === 'edit') {
      switch (type) {
        case 'resident':
          setResidents(residents.map(item => item.id === data.id ? data : item));
          break;
        case 'notice':
          setNotices(notices.map(item => item.id === data.id ? data : item));
          break;
        case 'visitor':
          setVisitors(visitors.map(item => item.id === data.id ? data : item));
          break;
        case 'complaint':
          setComplaints(complaints.map(item => item.id === data.id ? data : item));
          break;
        case 'event':
          setEvents(events.map(item => item.id === data.id ? data : item));
          break;
      }
      toast.success(`${type.charAt(0).toUpperCase() + type.slice(1)} updated successfully!`);
    }
  };

  const handleDelete = (type: 'resident' | 'notice' | 'visitor' | 'complaint' | 'event', id: number) => {
    if (!hasPermission(currentUser.role, type + 's', 'delete')) {
      toast.error('You do not have permission to delete this item.');
      return;
    }

    switch (type) {
      case 'resident':
        setResidents(residents.filter(item => item.id !== id));
        break;
      case 'notice':
        setNotices(notices.filter(item => item.id !== id));
        break;
      case 'visitor':
        setVisitors(visitors.filter(item => item.id !== id));
        break;
      case 'complaint':
        setComplaints(complaints.filter(item => item.id !== id));
        break;
      case 'event':
        setEvents(events.filter(item => item.id !== id));
        break;
    }
    toast.success(`${type.charAt(0).toUpperCase() + type.slice(1)} deleted successfully!`);
  };

  const ActionButtons = ({ type, item }: { type: 'resident' | 'notice' | 'visitor' | 'complaint' | 'event', item: any }) => (
    <div className="flex items-center space-x-2">
      {hasPermission(currentUser.role, type + 's', 'read') && (
        <Button
          size="sm"
          variant="outline"
          onClick={() => openModal('view', type, item)}
        >
          <Eye className="h-4 w-4" />
        </Button>
      )}
      {hasPermission(currentUser.role, type + 's', 'update') && (
        <Button
          size="sm"
          variant="outline"
          onClick={() => openModal('edit', type, item)}
        >
          <Edit className="h-4 w-4" />
        </Button>
      )}
      {hasPermission(currentUser.role, type + 's', 'delete') && (
        <Button
          size="sm"
          variant="destructive"
          onClick={() => handleDelete(type, item.id)}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <motion.div
          initial="initial"
          animate="animate"
          variants={staggerChildren}
          className="space-y-8"
        >
          {/* Header */}
          <motion.div variants={fadeInUp} className="text-center space-y-4">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="p-3 bg-gradient-to-r from-orange-400 to-red-500 rounded-full"
              >
                <Building2 className="h-8 w-8 text-white" />
              </motion.div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                SocietyConnect
              </h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Modern society management system for Indian residential communities
            </p>
            <UserSelector currentUser={currentUser} onUserChange={setCurrentUser} />
          </motion.div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsContent value="dashboard" className="space-y-8">
              <DashboardStats />
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <RecentActivities />
                </div>
                <div>
                  <MaintenanceOverview />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="residents" className="space-y-8">
              <motion.div variants={fadeInUp}>
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center space-x-2">
                        <Users className="h-5 w-5 text-orange-500" />
                        <span>Resident Management</span>
                      </CardTitle>
                      {hasPermission(currentUser.role, 'residents', 'create') && (
                        <Button onClick={() => openModal('create', 'resident')}>
                          <Plus className="h-4 w-4 mr-2" />
                          Add Resident
                        </Button>
                      )}
                    </div>
                    <CardDescription>
                      Manage all society members and their information
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {residents.map((resident, index) => (
                        <motion.div
                          key={resident.id}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <Card className="hover:shadow-lg transition-shadow">
                            <CardContent className="p-4">
                              <div className="flex items-center space-x-3 mb-3">
                                <Avatar>
                                  <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${resident.name}`} />
                                  <AvatarFallback>{resident.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1 min-w-0">
                                  <p className="font-medium truncate">{resident.name}</p>
                                  <p className="text-sm text-muted-foreground">{resident.flat}</p>
                                  <p className="text-xs text-muted-foreground">{resident.phone}</p>
                                </div>
                                <Badge variant={resident.status === 'Owner' ? 'default' : 'secondary'}>
                                  {resident.status}
                                </Badge>
                              </div>
                              <ActionButtons type="resident" item={resident} />
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="maintenance" className="space-y-8">
              <motion.div variants={fadeInUp}>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <IndianRupee className="h-5 w-5 text-green-500" />
                      <span>Maintenance Management</span>
                    </CardTitle>
                    <CardDescription>
                      Track maintenance fees, payments, and outstanding amounts
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Card className="border-green-200 bg-green-50">
                          <CardContent className="p-4">
                            <div className="text-center">
                              <p className="text-2xl font-bold text-green-600">₹8,45,000</p>
                              <p className="text-sm text-green-600">Total Collected</p>
                            </div>
                          </CardContent>
                        </Card>
                        <Card className="border-orange-200 bg-orange-50">
                          <CardContent className="p-4">
                            <div className="text-center">
                              <p className="text-2xl font-bold text-orange-600">₹1,55,000</p>
                              <p className="text-sm text-orange-600">Pending</p>
                            </div>
                          </CardContent>
                        </Card>
                        <Card className="border-blue-200 bg-blue-50">
                          <CardContent className="p-4">
                            <div className="text-center">
                              <p className="text-2xl font-bold text-blue-600">₹10,00,000</p>
                              <p className="text-sm text-blue-600">Total Due</p>
                            </div>
                          </CardContent>
                        </Card>
                      </div>

                      <div className="space-y-4">
                        <h3 className="font-semibold">Payment Status by Flat</h3>
                        {[
                          { flat: "A-101", owner: "Rajesh Kumar", amount: 5000, status: "Paid", dueDate: "2024-01-01" },
                          { flat: "B-205", owner: "Priya Sharma", amount: 5000, status: "Pending", dueDate: "2024-01-01" },
                          { flat: "C-303", owner: "Amit Patel", amount: 5000, status: "Paid", dueDate: "2024-01-01" },
                          { flat: "D-102", owner: "Sunita Gupta", amount: 5000, status: "Overdue", dueDate: "2023-12-01" },
                        ].map((payment, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="flex items-center justify-between p-4 border rounded-lg"
                          >
                            <div className="flex items-center space-x-4">
                              <div>
                                <p className="font-medium">{payment.flat}</p>
                                <p className="text-sm text-muted-foreground">{payment.owner}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-4">
                              <div className="text-right">
                                <p className="text-sm font-medium">₹{payment.amount}</p>
                                <p className="text-xs text-muted-foreground">Due: {payment.dueDate}</p>
                              </div>
                              <Badge 
                                variant={
                                  payment.status === 'Paid' ? 'default' : 
                                  payment.status === 'Pending' ? 'secondary' : 'destructive'
                                }
                              >
                                {payment.status}
                              </Badge>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="notices" className="space-y-8">
              <motion.div variants={fadeInUp}>
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center space-x-2">
                        <Bell className="h-5 w-5 text-blue-500" />
                        <span>Society Notices</span>
                      </CardTitle>
                      {hasPermission(currentUser.role, 'notices', 'create') && (
                        <Button onClick={() => openModal('create', 'notice')}>
                          <Plus className="h-4 w-4 mr-2" />
                          Add Notice
                        </Button>
                      )}
                    </div>
                    <CardDescription>
                      Important announcements and updates for residents
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {notices.map((notice, index) => (
                        <motion.div
                          key={notice.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <Card className="hover:shadow-lg transition-shadow">
                            <CardContent className="p-4">
                              <div className="flex items-start justify-between mb-3">
                                <h3 className="font-semibold text-lg">{notice.title}</h3>
                                <div className="flex items-center space-x-2">
                                  <Badge variant="outline">{notice.category}</Badge>
                                  <Badge 
                                    variant={notice.priority === 'high' ? 'destructive' : 'secondary'}
                                  >
                                    {notice.priority}
                                  </Badge>
                                </div>
                              </div>
                              <p className="text-muted-foreground mb-2">{notice.content}</p>
                              <p className="text-xs text-muted-foreground">Posted on: {notice.date}</p>
                              <div className="mt-3">
                                <ActionButtons type="notice" item={notice} />
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="visitors" className="space-y-8">
              <motion.div variants={fadeInUp}>
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center space-x-2">
                        <UserCheck className="h-5 w-5 text-purple-500" />
                        <span>Visitor Management</span>
                      </CardTitle>
                      {hasPermission(currentUser.role, 'visitors', 'create') && (
                        <Button onClick={() => openModal('create', 'visitor')}>
                          <Plus className="h-4 w-4 mr-2" />
                          Add Visitor
                        </Button>
                      )}
                    </div>
                    <CardDescription>
                      Track and manage visitor entries and approvals
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {visitors.map((visitor, index) => (
                        <motion.div
                          key={visitor.id}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-center justify-between p-4 border rounded-lg"
                        >
                          <div className="flex items-center space-x-4">
                            <Avatar>
                              <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${visitor.name}`} />
                              <AvatarFallback>{visitor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{visitor.name}</p>
                              <p className="text-sm text-muted-foreground">{visitor.visiting}</p>
                              <p className="text-xs text-muted-foreground">{visitor.phone}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4">
                            <div className="text-right">
                              <p className="text-sm font-medium">{visitor.time}</p>
                              <Badge 
                                variant={visitor.status === 'Approved' ? 'default' : 'secondary'}
                              >
                                {visitor.status}
                              </Badge>
                              <ActionButtons type="visitor" item={visitor} />
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="complaints" className="space-y-8">
              <motion.div variants={fadeInUp}>
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center space-x-2">
                        <AlertTriangle className="h-5 w-5 text-red-500" />
                        <span>Complaints & Issues</span>
                      </CardTitle>
                      {hasPermission(currentUser.role, 'complaints', 'create') && (
                        <Button onClick={() => openModal('create', 'complaint')}>
                          <Plus className="h-4 w-4 mr-2" />
                          Add Complaint
                        </Button>
                      )}
                    </div>
                    <CardDescription>
                      Track and resolve resident complaints and maintenance issues
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {complaints.map((complaint, index) => (
                        <motion.div
                          key={complaint.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <Card className="hover:shadow-lg transition-shadow">
                            <CardContent className="p-4">
                              <div className="flex items-start justify-between mb-3">
                                <h3 className="font-semibold text-lg">{complaint.title}</h3>
                                <div className="flex items-center space-x-2">
                                  <Badge 
                                    variant={
                                      complaint.status === 'Resolved' ? 'default' : 
                                      complaint.status === 'In Progress' ? 'secondary' : 'destructive'
                                    }
                                  >
                                    {complaint.status}
                                  </Badge>
                                  <Badge 
                                    variant={
                                      complaint.priority === 'High' ? 'destructive' : 
                                      complaint.priority === 'Medium' ? 'secondary' : 'outline'
                                    }
                                  >
                                    {complaint.priority}
                                  </Badge>
                                </div>
                              </div>
                              <p className="text-muted-foreground mb-2">{complaint.description}</p>
                              <div className="flex items-center justify-between text-xs text-muted-foreground">
                                <span>Reported by: {complaint.reporter}</span>
                                <span>Date: {complaint.date}</span>
                              </div>
                              <div className="mt-3">
                                <ActionButtons type="complaint" item={complaint} />
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="events" className="space-y-8">
              <motion.div variants={fadeInUp}>
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center space-x-2">
                        <Calendar className="h-5 w-5 text-green-500" />
                        <span>Society Events</span>
                      </CardTitle>
                      {hasPermission(currentUser.role, 'events', 'create') && (
                        <Button onClick={() => openModal('create', 'event')}>
                          <Plus className="h-4 w-4 mr-2" />
                          Add Event
                        </Button>
                      )}
                    </div>
                    <CardDescription>
                      Upcoming events and community activities
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {events.map((event, index) => (
                        <motion.div
                          key={event.id}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          <Card className="hover:shadow-lg transition-shadow">
                            <CardContent className="p-4">
                              <h3 className="font-semibold text-lg mb-3">{event.name}</h3>
                              <div className="space-y-1 text-sm text-muted-foreground">
                                <p>📅 {event.date} at {event.time}:00</p>
                                <p>📍 {event.location}</p>
                                <p>👥 {event.attendees} people interested</p>
                              </div>
                              <div className="mt-3 space-y-2">
                                <Button className="w-full" variant="outline">
                                  Join Event
                                </Button>
                                <ActionButtons type="event" item={event} />
                              </div>
                            </CardContent>
                          </Card>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </main>
      
      <CrudModal
        isOpen={modalState.isOpen}
        onClose={closeModal}
        mode={modalState.mode}
        type={modalState.type}
        data={modalState.data}
        onSave={handleSave}
      />
    </div>
  );
}