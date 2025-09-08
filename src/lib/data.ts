import type { Property } from '@/lib/types';

export const properties: Property[] = [
  {
    id: 'prop-1-sunnyvale-manor',
    address: '123 Sunnyvale Ave',
    city: 'Metropolis',
    state: 'CA',
    zip: '90210',
    type: 'Single Family',
    status: 'Occupied',
    imageUrl: 'https://picsum.photos/seed/prop1/800/600',
    purchasePrice: 750000,
    purchaseDate: '2020-01-15',
    currentValue: 950000,
    financials: {
      income: [
        { id: 'inc1', date: '2023-10-01', description: 'October Rent', category: 'Rent', amount: 3500, type: 'income' },
        { id: 'inc2', date: '2023-09-01', description: 'September Rent', category: 'Rent', amount: 3500, type: 'income' },
      ],
      expenses: [
        { id: 'exp1', date: '2023-10-15', description: 'Plumbing Repair', category: 'Maintenance', amount: -250, type: 'expense' },
        { id: 'exp2', date: '2023-10-05', description: 'Property Tax', category: 'Taxes', amount: -600, type: 'expense' },
      ]
    },
    documents: [
      { id: 'doc1', name: 'Lease Agreement 2023.pdf', type: 'Lease', uploadDate: '2023-01-10', url: '#' },
      { id: 'doc2', name: 'Home Appraisal Q1 2023.pdf', type: 'Appraisal', uploadDate: '2023-03-20', url: '#' },
    ],
    kpis: {
      occupancyRate: 100,
      netOperatingIncome: 32500,
      cashFlow: 1200,
      capRate: 4.3,
      returnOnInvestment: 15.2,
    },
    financialHistory: [
      { month: 'Jan', income: 3500, expenses: 1800 },
      { month: 'Feb', income: 3500, expenses: 1900 },
      { month: 'Mar', income: 3500, expenses: 1750 },
      { month: 'Apr', income: 3500, expenses: 2100 },
      { month: 'May', income: 3500, expenses: 1850 },
      { month: 'Jun', income: 3500, expenses: 2200 },
    ],
  },
  {
    id: 'prop-2-oakwood-plaza',
    address: '456 Oakwood Ct',
    city: 'Gotham',
    state: 'NY',
    zip: '10001',
    type: 'Multi-Family',
    status: 'Occupied',
    imageUrl: 'https://picsum.photos/seed/prop2/800/600',
    purchasePrice: 1200000,
    purchaseDate: '2018-06-20',
    currentValue: 1500000,
    financials: {
      income: [
        { id: 'inc3', date: '2023-10-01', description: 'October Rents', category: 'Rent', amount: 8000, type: 'income' },
      ],
      expenses: [
        { id: 'exp3', date: '2023-10-10', description: 'Landscaping', category: 'Maintenance', amount: -400, type: 'expense' },
      ]
    },
    documents: [
       { id: 'doc3', name: 'Building Inspection 2022.pdf', type: 'Inspection Report', uploadDate: '2022-11-05', url: '#' },
    ],
    kpis: {
      occupancyRate: 95,
      netOperatingIncome: 75000,
      cashFlow: 2500,
      capRate: 6.25,
      returnOnInvestment: 12.5,
    },
    financialHistory: [
      { month: 'Jan', income: 8000, expenses: 4500 },
      { month: 'Feb', income: 8000, expenses: 4800 },
      { month: 'Mar', income: 7500, expenses: 4600 },
      { month: 'Apr', income: 8000, expenses: 5000 },
      { month: 'May', income: 8000, expenses: 4700 },
      { month: 'Jun', income: 8000, expenses: 4900 },
    ],
  },
  {
    id: 'prop-3-creekside-industrial',
    address: '789 Creekside Dr',
    city: 'Star City',
    state: 'WA',
    zip: '98101',
    type: 'Industrial',
    status: 'Vacant',
    imageUrl: 'https://picsum.photos/seed/prop3/800/600',
    purchasePrice: 2500000,
    purchaseDate: '2021-11-01',
    currentValue: 2750000,
    financials: {
      income: [],
      expenses: [
        { id: 'exp4', date: '2023-10-20', description: 'Security Services', category: 'Security', amount: -1500, type: 'expense' },
      ]
    },
    documents: [
       { id: 'doc4', name: 'Environmental Assessment.pdf', type: 'Other', uploadDate: '2021-10-15', url: '#' },
    ],
    kpis: {
      occupancyRate: 0,
      netOperatingIncome: -18000,
      cashFlow: -1500,
      capRate: -0.65,
      returnOnInvestment: -5.0,
    },
    financialHistory: [
      { month: 'Jan', income: 0, expenses: 1500 },
      { month: 'Feb', income: 0, expenses: 1500 },
      { month: 'Mar', income: 0, expenses: 1500 },
      { month: 'Apr', income: 0, expenses: 1500 },
      { month: 'May', income: 0, expenses: 1500 },
      { month: 'Jun', income: 0, expenses: 1500 },
    ],
  },
  {
    id: 'prop-4-main-street-retail',
    address: '101 Main St',
    city: 'Central City',
    state: 'TX',
    zip: '73301',
    type: 'Commercial',
    status: 'Under Renovation',
    imageUrl: 'https://picsum.photos/seed/prop4/800/600',
    purchasePrice: 800000,
    purchaseDate: '2022-08-10',
    currentValue: 850000,
    financials: {
      income: [],
      expenses: [
         { id: 'exp5', date: '2023-10-25', description: 'Renovation Supplies', category: 'Renovation', amount: -15000, type: 'expense' },
      ]
    },
    documents: [],
    kpis: {
      occupancyRate: 0,
      netOperatingIncome: -50000,
      cashFlow: -4166,
      capRate: 0,
      returnOnInvestment: -8.2,
    },
    financialHistory: [
      { month: 'Jan', income: 0, expenses: 1000 },
      { month: 'Feb', income: 0, expenses: 1000 },
      { month: 'Mar', income: 10000, expenses: 25000 },
      { month: 'Apr', income: 0, expenses: 18000 },
      { month: 'May', income: 0, expenses: 32000 },
      { month: 'Jun', income: 0, expenses: 12000 },
    ],
  },
];

export const getPropertyById = (id: string): Property | undefined => {
  return properties.find(p => p.id === id);
}
