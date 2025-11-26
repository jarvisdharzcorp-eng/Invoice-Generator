import React, { useMemo } from 'react';
import { InvoiceData } from '../types';

interface InvoicePreviewProps {
  data: InvoiceData;
}

export const InvoicePreview: React.FC<InvoicePreviewProps> = ({ data }) => {
  
  const { total } = useMemo(() => {
    const sum = data.items.reduce((acc, item) => acc + (item.quantity * item.rate), 0);
    return { total: sum };
  }, [data.items]);

  const formatCurrency = (amount: number) => {
    if (amount === 0) return 'FREE';
    
    // Custom formatting for IDR to match the example (Rp 9,000,000)
    if (data.currency === 'IDR') {
        return `Rp ${new Intl.NumberFormat('id-ID').format(amount)}`;
    }

    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: data.currency,
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
  };

  // Dynamic styles based on themeColor
  const themeStyle = { borderColor: data.themeColor };
  const bgThemeStyle = { backgroundColor: data.themeColor, color: '#ffffff' };
  const textThemeStyle = { color: data.themeColor };

  return (
    <div className="bg-white shadow-2xl print:shadow-none w-[210mm] min-h-[297mm] flex flex-col p-12 md:p-16 text-black font-sans relative transition-colors duration-300 mx-auto">
      
      {/* Header Section */}
      <div className="flex justify-between items-start mb-16">
        <h1 className="text-6xl font-extrabold tracking-tight uppercase" style={textThemeStyle}>INVOICE</h1>
        
        <div className="border-4 px-6 py-2" style={themeStyle}>
            <span className="text-3xl font-bold tracking-wider block leading-none pt-1" style={textThemeStyle}>{data.invoiceNumber}</span>
        </div>
      </div>

      {/* Info Grid */}
      <div className="flex justify-between mb-16">
        {/* Left Column */}
        <div className="space-y-8">
            <div>
                <h3 className="font-bold text-lg mb-1" style={textThemeStyle}>Date Issued:</h3>
                <p className="text-lg font-light text-black">{formatDate(data.date)}</p>
            </div>
            <div>
                <h3 className="font-bold text-lg mb-1" style={textThemeStyle}>Issued to:</h3>
                <p className="text-lg font-light text-black">{data.clientName}</p>
            </div>
        </div>

        {/* Right Column */}
        <div className="text-right">
             <h3 className="font-bold text-lg mb-1" style={textThemeStyle}>Contact Info:</h3>
             <p className="text-lg font-light text-black">{data.senderName}</p>
             <p className="text-lg font-light text-black tracking-wide">{data.senderPhone}</p>
        </div>
      </div>

      {/* Table */}
      <div className="flex-grow mb-12">
        <table className="w-full">
            <thead>
                <tr style={bgThemeStyle}>
                    <th className="py-4 px-6 text-left font-bold uppercase tracking-wider text-sm w-[50%]">Description</th>
                    <th className="py-4 px-2 text-center font-bold uppercase tracking-wider text-sm">Qty</th>
                    <th className="py-4 px-2 text-left font-bold uppercase tracking-wider text-sm">Price</th>
                    <th className="py-4 px-6 text-right font-bold uppercase tracking-wider text-sm">Total</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
                {data.items.map((item) => (
                    <tr key={item.id}>
                        <td className="py-6 px-6 align-top">
                            <p className="text-lg text-black leading-snug">{item.description}</p>
                        </td>
                        <td className="py-6 px-2 align-top text-center text-lg text-black">{item.quantity}</td>
                        <td className="py-6 px-2 align-top text-lg whitespace-nowrap text-black">{formatCurrency(item.rate)}</td>
                        <td className="py-6 px-6 align-top text-right text-lg font-medium whitespace-nowrap text-black">
                            {formatCurrency(item.quantity * item.rate)}
                        </td>
                    </tr>
                ))}
            </tbody>
            <tfoot>
                <tr>
                   <td colSpan={2}></td>
                   <td className="py-6 px-2 text-lg font-bold uppercase tracking-wider pt-8" style={textThemeStyle}>Grand Total</td> 
                   <td className="py-6 px-6 text-right text-lg font-bold pt-8 whitespace-nowrap" style={textThemeStyle}>{formatCurrency(total)}</td> 
                </tr>
            </tfoot>
        </table>
      </div>

      {/* Footer Section */}
      <div className="flex items-end justify-between mt-auto pt-12">
        {/* Payment Info */}
        <div className="w-1/2">
            <h3 className="font-bold text-lg mb-2" style={textThemeStyle}>Payment Info:</h3>
            <div className="space-y-1 text-lg font-light text-black">
                <p><span className="font-normal">Bank Name:</span> {data.bankDetails.bankName}</p>
                <p><span className="font-normal">Account No:</span> {data.bankDetails.accountNumber}</p>
                <p><span className="font-normal">Account Name:</span> {data.bankDetails.accountName}</p>
            </div>
        </div>

        {/* Thank You */}
        <div className="w-1/2 text-right">
            <h2 className="text-6xl font-bold uppercase leading-none" style={textThemeStyle}>
                Thank<br />You
            </h2>
        </div>
      </div>

    </div>
  );
};