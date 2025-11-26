import React, { useState } from 'react';
import { InvoiceData, InvoiceItem, Currency } from '../types';
import { enhanceDescription } from '../services/geminiService';
import { Plus, Trash2, Sparkles, RefreshCw, Printer, Palette, X } from 'lucide-react';

interface InvoiceEditorProps {
  data: InvoiceData;
  onChange: (data: InvoiceData) => void;
  onClose?: () => void;
}

export const InvoiceEditor: React.FC<InvoiceEditorProps> = ({ data, onChange, onClose }) => {
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleChange = (field: keyof InvoiceData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const handleBankChange = (field: keyof typeof data.bankDetails, value: string) => {
    onChange({
        ...data,
        bankDetails: {
            ...data.bankDetails,
            [field]: value
        }
    });
  };

  const handleItemChange = (id: string, field: keyof InvoiceItem, value: any) => {
    const newItems = data.items.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    );
    onChange({ ...data, items: newItems });
  };

  const addItem = () => {
    const newItem: InvoiceItem = {
      id: Date.now().toString(),
      description: "New Service",
      quantity: 1,
      rate: 0
    };
    onChange({ ...data, items: [...data.items, newItem] });
  };

  const removeItem = (id: string) => {
    onChange({ ...data, items: data.items.filter(i => i.id !== id) });
  };

  // AI Actions
  const handleEnhanceItem = async (id: string, currentDesc: string) => {
    setLoadingId(id);
    try {
      const enhanced = await enhanceDescription(currentDesc);
      handleItemChange(id, 'description', enhanced);
    } finally {
      setLoadingId(null);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-dark-800 shadow-2xl rounded-xl p-4 md:p-6 space-y-6 md:space-y-8 h-full overflow-y-auto border border-dark-700 text-slate-200 custom-scrollbar pb-20 md:pb-6">
      
      <div className="flex items-center justify-between pb-4 border-b border-dark-700">
         <h2 className="text-xl font-bold text-white tracking-tight">
            <span className="text-brand">Edit</span> Invoice
         </h2>
         <div className="flex items-center gap-2">
            <button 
                onClick={handlePrint}
                className="flex items-center gap-2 bg-brand hover:bg-brand-600 text-white px-3 py-2 md:px-4 md:py-2 rounded-lg font-bold transition-colors shadow-lg shadow-brand/20 text-xs md:text-sm uppercase tracking-wide"
            >
                <Printer size={16} />
                <span className="hidden sm:inline">Export</span>
            </button>
            {onClose && (
                <button 
                    onClick={onClose}
                    className="lg:hidden p-2 text-slate-400 hover:text-white bg-dark-700 rounded-lg"
                >
                    <X size={20} />
                </button>
            )}
         </div>
      </div>

      {/* Branding Tools */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
            <Palette size={12} />
            <span>Invoice Accent Color</span>
        </div>
        <div className="flex gap-3">
            {/* Brand Orange */}
            <button 
                onClick={() => handleChange('themeColor', '#FF4400')}
                className={`w-8 h-8 rounded-full border-2 transition-all ${data.themeColor === '#FF4400' ? 'border-white ring-2 ring-brand' : 'border-transparent opacity-50 hover:opacity-100'}`}
                style={{ backgroundColor: '#FF4400' }}
                title="Brand Orange"
            />
            {/* Classic Black */}
            <button 
                onClick={() => handleChange('themeColor', '#000000')}
                className={`w-8 h-8 rounded-full border-2 transition-all ${data.themeColor === '#000000' ? 'border-white ring-2 ring-white' : 'border-transparent opacity-50 hover:opacity-100'}`}
                style={{ backgroundColor: '#000000' }}
                title="Classic Black"
            />
             {/* Deep Blue */}
             <button 
                onClick={() => handleChange('themeColor', '#2563eb')}
                className={`w-8 h-8 rounded-full border-2 transition-all ${data.themeColor === '#2563eb' ? 'border-white ring-2 ring-blue-600' : 'border-transparent opacity-50 hover:opacity-100'}`}
                style={{ backgroundColor: '#2563eb' }}
                title="Corporate Blue"
            />
        </div>
      </section>

      {/* Header Info */}
      <section className="grid grid-cols-2 gap-4">
        <div className="col-span-1">
          <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Invoice #</label>
          <input 
            type="text" 
            value={data.invoiceNumber}
            onChange={(e) => handleChange('invoiceNumber', e.target.value)}
            className="input-dark font-mono text-brand font-bold"
          />
        </div>
        <div className="col-span-1">
          <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Date Issued</label>
          <input 
            type="date" 
            value={data.date}
            onChange={(e) => handleChange('date', e.target.value)}
            className="input-dark"
          />
        </div>
      </section>

      {/* People */}
      <section className="space-y-4">
        <div className="p-4 bg-dark-900/50 rounded-lg border border-dark-700">
          <h3 className="text-xs font-bold text-brand mb-3 uppercase tracking-wider">Sender (You)</h3>
          <div className="grid grid-cols-1 gap-3">
            <input placeholder="Name" value={data.senderName} onChange={e => handleChange('senderName', e.target.value)} className="input-dark" />
            <input placeholder="Phone Number" value={data.senderPhone} onChange={e => handleChange('senderPhone', e.target.value)} className="input-dark" />
          </div>
        </div>

        <div className="p-4 bg-dark-900/50 rounded-lg border border-dark-700">
          <h3 className="text-xs font-bold text-slate-400 mb-3 uppercase tracking-wider">Recipient (Client)</h3>
          <div className="grid grid-cols-1 gap-3">
            <input placeholder="Client Name / Company" value={data.clientName} onChange={e => handleChange('clientName', e.target.value)} className="input-dark" />
          </div>
        </div>
      </section>

      {/* Items */}
      <section>
        <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-white">Services</h3>
            <select 
                value={data.currency}
                onChange={(e) => handleChange('currency', e.target.value as Currency)}
                className="text-xs border-none bg-dark-700 text-slate-300 rounded px-2 py-1 focus:ring-1 focus:ring-brand"
            >
                {Object.values(Currency).map(c => <option key={c} value={c}>{c}</option>)}
            </select>
        </div>
        
        <div className="space-y-4">
          {data.items.map((item) => (
            <div key={item.id} className="flex flex-col gap-2 p-4 border border-dark-700 rounded-xl bg-dark-900/30 group hover:border-brand/30 transition-colors">
              <div className="relative">
                <textarea 
                    value={item.description}
                    onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                    className="w-full rounded-lg border border-dark-700 bg-dark-800 px-3 py-2 text-sm text-slate-200 focus:ring-1 focus:ring-brand focus:border-brand resize-none h-20 placeholder-slate-600"
                    placeholder="Description of service..."
                />
                 <button
                    onClick={() => handleEnhanceItem(item.id, item.description)}
                    disabled={loadingId === item.id}
                    className="absolute right-2 bottom-2 text-slate-500 hover:text-brand p-1.5 rounded-md bg-dark-700 hover:bg-dark-600 transition-all"
                    title="AI: Polish description"
                >
                    {loadingId === item.id ? <RefreshCw className="animate-spin" size={14} /> : <Sparkles size={14} />}
                </button>
              </div>
              
              <div className="flex flex-wrap sm:flex-nowrap gap-3 items-center mt-1">
                <div className="grid grid-cols-2 gap-3 w-full sm:w-auto flex-grow sm:flex-grow-0">
                    <div className="sm:w-20">
                        <label className="text-[10px] uppercase text-slate-500 font-bold ml-1 mb-1 block">Qty</label>
                        <input 
                            type="number"
                            value={item.quantity}
                            onChange={(e) => handleItemChange(item.id, 'quantity', parseFloat(e.target.value))}
                            className="w-full rounded-lg border border-dark-700 bg-dark-800 px-2 py-2 sm:py-1.5 text-sm text-right text-white focus:border-brand focus:outline-none"
                        />
                    </div>
                    <div className="sm:w-32">
                        <label className="text-[10px] uppercase text-slate-500 font-bold ml-1 mb-1 block">Price</label>
                        <input 
                            type="number"
                            value={item.rate}
                            onChange={(e) => handleItemChange(item.id, 'rate', parseFloat(e.target.value))}
                            className="w-full rounded-lg border border-dark-700 bg-dark-800 px-2 py-2 sm:py-1.5 text-sm text-right text-white focus:border-brand focus:outline-none"
                        />
                    </div>
                </div>

                <div className="flex justify-between w-full sm:w-auto items-center sm:flex-grow sm:justify-end gap-3 pt-2 sm:pt-5">
                     <span className="sm:hidden text-xs font-bold text-slate-500 uppercase">Total:</span>
                     <div className="text-right text-sm font-bold text-brand">
                        {(item.quantity * item.rate).toLocaleString()}
                    </div>
                    <button 
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-slate-600 hover:text-red-500 rounded-md transition-colors"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <button 
            onClick={addItem}
            className="mt-4 w-full py-3 border border-dashed border-dark-700 rounded-xl text-slate-500 hover:border-brand hover:text-brand flex items-center justify-center gap-2 font-medium transition-all bg-dark-800/50 hover:bg-dark-800"
        >
            <Plus size={16} /> Add Service Item
        </button>
      </section>

      {/* Payment Info */}
      <section className="p-4 bg-dark-900/50 rounded-lg border border-dark-700">
         <h3 className="text-xs font-bold text-slate-400 mb-3 uppercase tracking-wider">Payment Details</h3>
         <div className="space-y-3">
            <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">Bank Name</label>
                <input 
                    value={data.bankDetails.bankName} 
                    onChange={e => handleBankChange('bankName', e.target.value)} 
                    className="input-dark" 
                />
            </div>
            <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">Account Number</label>
                <input 
                    value={data.bankDetails.accountNumber} 
                    onChange={e => handleBankChange('accountNumber', e.target.value)} 
                    className="input-dark font-mono" 
                />
            </div>
            <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">Account Name</label>
                <input 
                    value={data.bankDetails.accountName} 
                    onChange={e => handleBankChange('accountName', e.target.value)} 
                    className="input-dark" 
                />
            </div>
         </div>
      </section>

      <style>{`
        .input-dark {
            width: 100%;
            border-radius: 0.5rem;
            border: 1px solid #262626; /* dark-700 */
            background-color: #171717; /* dark-800 */
            padding: 0.5rem 0.75rem;
            font-size: 0.875rem;
            color: #e2e8f0; /* slate-200 */
            transition: all 0.2s;
        }
        .input-dark:focus {
            outline: none;
            border-color: #FF4400; /* brand */
            box-shadow: 0 0 0 1px #FF4400;
        }
        .input-dark::placeholder {
            color: #525252;
        }
      `}</style>
    </div>
  );
};