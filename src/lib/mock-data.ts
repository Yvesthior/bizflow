import { Client, Invoice, Appointment, Expense } from './types';

export const mockClients: Client[] = [
  { id: '1', name: 'Alex Thompson', email: 'alex@thompson.com', phone: '555-0101', company: 'Thompson Creatives', status: 'active', lastActivity: '2024-05-15' },
  { id: '2', name: 'Sarah Miller', email: 'sarah@millermedia.com', phone: '555-0102', company: 'Miller Media', status: 'active', lastActivity: '2024-05-18' },
  { id: '3', name: 'James Wilson', email: 'j.wilson@techflow.io', phone: '555-0103', company: 'TechFlow Solutions', status: 'inactive', lastActivity: '2024-03-10' },
  { id: '4', name: 'Elena Rodriguez', email: 'elena@elenaart.com', phone: '555-0104', company: 'Rodriguez Arts', status: 'active', lastActivity: '2024-05-20' },
];

export const mockInvoices: Invoice[] = [
  { id: 'INV-001', invoiceNumber: 'INV-2024-001', clientId: '1', clientName: 'Alex Thompson', amount: 1500, date: '2024-05-01', dueDate: '2024-05-15', status: 'paid' },
  { id: 'INV-002', invoiceNumber: 'INV-2024-002', clientId: '2', clientName: 'Sarah Miller', amount: 2450, date: '2024-05-10', dueDate: '2024-05-24', status: 'sent' },
  { id: 'INV-003', invoiceNumber: 'INV-2024-003', clientId: '3', clientName: 'James Wilson', amount: 800, date: '2024-04-15', dueDate: '2024-04-29', status: 'overdue' },
  { id: 'INV-004', invoiceNumber: 'INV-2024-004', clientId: '4', clientName: 'Elena Rodriguez', amount: 1200, date: '2024-05-18', dueDate: '2024-06-01', status: 'draft' },
];

export const mockAppointments: Appointment[] = [
  { id: '1', clientId: '1', clientName: 'Alex Thompson', title: 'Q2 Strategy Review', date: '2024-05-25', startTime: '10:00 AM', endTime: '11:00 AM', status: 'scheduled' },
  { id: '2', clientId: '2', clientName: 'Sarah Miller', title: 'Project Kickoff', date: '2024-05-26', startTime: '02:00 PM', endTime: '03:30 PM', status: 'scheduled' },
  { id: '3', clientId: '4', clientName: 'Elena Rodriguez', title: 'Monthly Consultation', date: '2024-05-24', startTime: '11:00 AM', endTime: '12:00 PM', status: 'scheduled' },
];

export const mockStats = {
  revenue: 24500,
  expenses: 8200,
  profit: 16300,
  growth: 12.5,
};

export const revenueData = [
  { name: 'Jan', value: 4500 },
  { name: 'Feb', value: 5200 },
  { name: 'Mar', value: 4800 },
  { name: 'Apr', value: 6100 },
  { name: 'May', value: 5900 },
  { name: 'Jun', value: 7200 },
];