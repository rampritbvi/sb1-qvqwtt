export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'secretary' | 'treasurer' | 'resident' | 'security';
  flat?: string;
  phone: string;
  avatar?: string;
}

export interface Permission {
  create: boolean;
  read: boolean;
  update: boolean;
  delete: boolean;
}

export const rolePermissions: Record<string, Record<string, Permission>> = {
  admin: {
    residents: { create: true, read: true, update: true, delete: true },
    notices: { create: true, read: true, update: true, delete: true },
    visitors: { create: true, read: true, update: true, delete: true },
    complaints: { create: true, read: true, update: true, delete: true },
    events: { create: true, read: true, update: true, delete: true },
    maintenance: { create: true, read: true, update: true, delete: true },
  },
  secretary: {
    residents: { create: true, read: true, update: true, delete: false },
    notices: { create: true, read: true, update: true, delete: true },
    visitors: { create: true, read: true, update: true, delete: false },
    complaints: { create: false, read: true, update: true, delete: false },
    events: { create: true, read: true, update: true, delete: true },
    maintenance: { create: false, read: true, update: false, delete: false },
  },
  treasurer: {
    residents: { create: false, read: true, update: false, delete: false },
    notices: { create: true, read: true, update: false, delete: false },
    visitors: { create: false, read: true, update: false, delete: false },
    complaints: { create: false, read: true, update: false, delete: false },
    events: { create: false, read: true, update: false, delete: false },
    maintenance: { create: true, read: true, update: true, delete: false },
  },
  resident: {
    residents: { create: false, read: true, update: false, delete: false },
    notices: { create: false, read: true, update: false, delete: false },
    visitors: { create: true, read: true, update: false, delete: false },
    complaints: { create: true, read: true, update: false, delete: false },
    events: { create: false, read: true, update: false, delete: false },
    maintenance: { create: false, read: true, update: false, delete: false },
  },
  security: {
    residents: { create: false, read: true, update: false, delete: false },
    notices: { create: false, read: true, update: false, delete: false },
    visitors: { create: true, read: true, update: true, delete: false },
    complaints: { create: true, read: true, update: false, delete: false },
    events: { create: false, read: true, update: false, delete: false },
    maintenance: { create: false, read: true, update: false, delete: false },
  },
};

// Fake users for demonstration
export const fakeUsers: User[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    email: 'rajesh.kumar@email.com',
    role: 'admin',
    flat: 'A-101',
    phone: '+91 98765 43210',
  },
  {
    id: '2',
    name: 'Priya Sharma',
    email: 'priya.sharma@email.com',
    role: 'secretary',
    flat: 'B-205',
    phone: '+91 87654 32109',
  },
  {
    id: '3',
    name: 'Amit Patel',
    email: 'amit.patel@email.com',
    role: 'treasurer',
    flat: 'C-303',
    phone: '+91 76543 21098',
  },
  {
    id: '4',
    name: 'Sunita Gupta',
    email: 'sunita.gupta@email.com',
    role: 'resident',
    flat: 'D-102',
    phone: '+91 65432 10987',
  },
  {
    id: '5',
    name: 'Vikram Singh',
    email: 'vikram.singh@email.com',
    role: 'security',
    phone: '+91 54321 09876',
  },
];

export function hasPermission(userRole: string, module: string, action: keyof Permission): boolean {
  return rolePermissions[userRole]?.[module]?.[action] || false;
}

export function getCurrentUser(): User {
  // In a real app, this would come from authentication context
  return fakeUsers[0]; // Default to admin for demo
}