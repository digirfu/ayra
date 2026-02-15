import { CompanyDetails, PaymentDetails, InvoiceData } from './types';

export const INDIAN_STATES = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", 
  "Chandigarh", "Chhattisgarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa", 
  "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", 
  "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", 
  "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", 
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
];

export const DEFAULT_COMPANY: CompanyDetails = {
  name: "Ayra Handmade Masala",
  address: "Shop No. 12, Spice Market, Khari Baoli, Delhi - 110006",
  gstin: "07AAAAA0000A1Z5",
  phone: "+91 98765 43210",
  state: "Tamil Nadu",
  email: "hello@ayramasalay.com"
};

export const DEFAULT_PAYMENT: PaymentDetails = {
  bankName: "HDFC Bank",
  accountNumber: "50100456789012",
  ifsc: "HDFC0001234",
  upiId: "ayramasalay@upi"
};

export const INITIAL_INVOICE: InvoiceData = {
  invoiceNo: "AYRA-001",
  invoiceDate: new Date().toISOString().split('T')[0],
  dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  placeOfSupply: "Tamil Nadu",
  paymentMode: 'Bank',
  items: [
    {
      id: '1',
      name: 'Red Chili Powder (Fine Ground)',
      hsn: '0910',
      // Fix: Removed 'batch' property as it is not present in the InvoiceItem type definition
      quantity: 5,
      unit: 'kg',
      rate: 450,
      amount: 2250,
      // Added missing required property gstRate
      gstRate: 5
    }
  ],
  discount: 0,
  discountType: 'Percentage',
  roundOff: 0,
  customer: {
    name: "",
    businessName: "",
    address: "",
    state: "Tamil Nadu",
    gstin: "",
    phone: ""
  },
  company: DEFAULT_COMPANY,
  payment: DEFAULT_PAYMENT
};