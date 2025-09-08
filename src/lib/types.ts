export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: string;
  amount: number;
  type: 'income' | 'expense';
}

export interface Document {
  id: string;
  name: string;
  type: 'Lease' | 'Appraisal' | 'Inspection Report' | 'Other';
  uploadDate: string;
  url: string;
}

export interface Property {
  id: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  type: 'Single Family' | 'Multi-Family' | 'Commercial' | 'Industrial';
  status: 'Occupied' | 'Vacant' | 'Under Renovation';
  imageUrl: string;
  purchasePrice: number;
  purchaseDate: string;
  currentValue: number;
  financials: {
    income: Transaction[];
    expenses: Transaction[];
  },
  documents: Document[];
  kpis: {
    occupancyRate: number;
    netOperatingIncome: number;
    cashFlow: number;
    capRate: number;
    returnOnInvestment: number;
  };
  financialHistory: { month: string; income: number; expenses: number }[];
}
