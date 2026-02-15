
export interface InvoiceItem {
  id: string;
  name: string;
  hsn: string;
  quantity: number;
  unit: 'kg' | 'pack' | 'g';
  rate: number;
  amount: number;
  gstRate: number; // Added per-item GST rate
}

export interface Product {
  id: string;
  name: string;
  hsn: string;
  rate: number;
  unit: 'kg' | 'pack' | 'g';
  gstRate: number; // Added per-product GST rate
}

export interface CompanyDetails {
  name: string;
  address: string;
  gstin: string;
  phone: string;
  state: string;
  email: string;
}

export interface CustomerDetails {
  name: string;
  businessName: string;
  address: string;
  state: string;
  gstin: string;
  phone: string;
}

export interface PaymentDetails {
  bankName: string;
  accountNumber: string;
  ifsc: string;
  upiId: string;
}

export interface InvoiceData {
  invoiceNo: string;
  invoiceDate: string;
  dueDate: string;
  placeOfSupply: string;
  paymentMode: 'Cash' | 'UPI' | 'Bank';
  items: InvoiceItem[];
  discount: number;
  discountType: 'Percentage' | 'Fixed';
  roundOff: number;
  customer: CustomerDetails;
  company: CompanyDetails;
  payment: PaymentDetails;
}

export interface DashboardStats {
  todaySales: number;
  totalOrders: number;
  totalInvoices: number;
  gstCollected: number;
}
