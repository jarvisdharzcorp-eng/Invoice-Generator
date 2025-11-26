export enum Currency {
  IDR = 'IDR',
  USD = 'USD',
  EUR = 'EUR',
  GBP = 'GBP',
  AUD = 'AUD',
  CAD = 'CAD'
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
}

export interface BankDetails {
  bankName: string;
  accountNumber: string;
  accountName: string;
}

export interface InvoiceData {
  invoiceNumber: string;
  date: string;
  currency: Currency;
  themeColor: string; // Hex color for accent
  
  // Freelancer / Developer Info
  senderName: string;
  senderPhone: string;
  
  // Client Info
  clientName: string; // "Issued to"
  
  items: InvoiceItem[];
  
  bankDetails: BankDetails;
}

export const DEFAULT_INVOICE: InvoiceData = {
  invoiceNumber: "251103",
  date: "2025-11-03",
  currency: Currency.IDR,
  themeColor: "#FF4400", // Default to Website Orange
  senderName: "Richard Dharmawan",
  senderPhone: "0896 0630 8000",
  clientName: "Bapak Jeffrey",
  items: [
    {
      id: '1',
      description: "Custom Responsive Company Profile Website Design Service",
      quantity: 1,
      rate: 9000000
    },
    {
      id: '2',
      description: "1-Year Elementor Pro",
      quantity: 1,
      rate: 0
    },
    {
      id: '3',
      description: "Logo Design Service",
      quantity: 1,
      rate: 1000000
    }
  ],
  bankDetails: {
    bankName: "BCA",
    accountNumber: "16 20 11 2000",
    accountName: "Richard Dharmawan"
  }
};