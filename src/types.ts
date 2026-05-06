export type UserRole = 'ADMIN' | 'MANAGER' | 'EMPLOYEE' | 'CLIENT';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'TODO' | 'IN_PROGRESS' | 'COMPLETED';
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  assignedTo: string; // User ID
  createdBy: string; // User ID
  dueDate: string;
  createdAt: string;
  attachments?: string[];
  notes?: string;
}

export interface Client {
  id: string;
  name: string;
  contactEmail: string;
  phone?: string;
  status: 'ACTIVE' | 'INACTIVE' | 'PROSPECT';
  projectDetails: string;
  assignedManager: string; // User ID
  notes?: string;
  createdAt: string;
  subscriptionPlan?: string;
  subscriptionExpiry?: string;
}

export interface Transaction {
  id: string;
  type: 'INCOME' | 'EXPENSE';
  amount: number;
  category: string;
  description: string;
  date: string;
  clientId?: string;
  invoiceId?: string;
}

export interface SocialIdea {
  id: string;
  title: string;
  content: string;
  category: 'INSTAGRAM' | 'REEL' | 'LINKEDIN' | 'CAMPAIGN';
  tags: string[];
  assignedTo?: string;
  status: 'IDEA' | 'PLANNED' | 'PUBLISHED';
  createdAt: string;
}

export interface DailyReport {
  id: string;
  userId: string;
  date: string;
  workDone: string;
  timeSpent?: string;
  blockers?: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  managerComment?: string;
}
