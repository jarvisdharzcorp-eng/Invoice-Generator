import React, { useState, useEffect, useRef } from 'react';
import { InvoiceData, DEFAULT_INVOICE } from './types';
import { InvoiceEditor } from './components/InvoiceEditor';
import { InvoicePreview } from './components/InvoicePreview';
import { Layout, Menu, X } from 'lucide-react';

const App: React.FC = () => {
  const [invoiceData, setInvoiceData] = useState<InvoiceData>(DEFAULT_INVOICE);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Scaling Logic for Preview
  const [scale, setScale] = useState(1);
  const previewContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      if (previewContainerRef.current) {
        const containerWidth = previewContainerRef.current.offsetWidth;
        // 210mm is approx 794px at 96 DPI. Adding some buffer for margins.
        const baseWidth = 850; 
        // We only scale down, never up above 1 (unless we want zoom, but 1 is usually max for readability)
        const newScale = Math.min(containerWidth / baseWidth, 1);
        setScale(newScale);
      }
    };

    // Initial calc
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobileMenuOpen]); // Re-calc when layout changes

  return (
    <div className="min-h-screen bg-dark-900 flex flex-col font-sans">
      {/* Top Navigation Bar */}
      <header className="bg-dark-800 border-b border-dark-700 h-16 flex items-center px-4 md:px-6 justify-between sticky top-0 z-30 print:hidden">
        <div className="flex items-center gap-3">
            <div className="bg-brand text-white p-2 rounded-lg shadow-[0_0_15px_rgba(255,68,0,0.3)]">
                <Layout size={20} />
            </div>
            <h1 className="font-bold text-white text-lg tracking-tight">
                WP Invoicer <span className="text-brand">AI</span>
            </h1>
        </div>
        
        <div className="hidden md:flex text-xs font-medium text-slate-500 uppercase tracking-widest">
            Richard's Portfolio Edition
        </div>

        <button 
            className="lg:hidden p-2 text-slate-400 hover:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
            {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main className="flex-grow flex flex-col lg:flex-row overflow-hidden relative">
        
        {/* Left Side: Editor (Drawer on Mobile/Tablet, Sidebar on Desktop) */}
        <div className={`
            fixed lg:relative inset-0 z-20 lg:z-0 bg-dark-900 lg:bg-transparent
            transform transition-transform duration-300 ease-in-out
            ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
            lg:translate-x-0 lg:w-[480px] xl:w-[500px] lg:border-r border-dark-700
            flex-shrink-0 h-[calc(100vh-64px)] print:hidden
        `}>
            <div className="h-full p-4 overflow-hidden">
                <InvoiceEditor 
                    data={invoiceData} 
                    onChange={setInvoiceData} 
                    onClose={() => setIsMobileMenuOpen(false)}
                />
            </div>
        </div>

        {/* Overlay for mobile when menu is open */}
        {isMobileMenuOpen && (
            <div 
                className="fixed inset-0 bg-black/60 z-10 lg:hidden print:hidden backdrop-blur-sm"
                onClick={() => setIsMobileMenuOpen(false)}
            />
        )}

        {/* Right Side: Preview */}
        <div 
            className="flex-grow overflow-y-auto bg-neutral-950 print:bg-white print:overflow-visible flex justify-center relative custom-scrollbar"
            ref={previewContainerRef}
        >
            <div 
                className="origin-top transition-transform duration-200 ease-out my-8 print:my-0 print:transform-none"
                style={{ 
                    transform: `scale(${scale})`,
                    // We set explicit size to ensure the transform origin works correctly
                    width: '210mm',
                    // Compensate for the white space created by scaling a centered item if needed, 
                    // though flex-center handles horizontal well. 
                    // Vertical height adjustment might be needed if standard flow is required, 
                    // but for a preview pane, scrolling is fine.
                    marginBottom: `-${(1 - scale) * 297}mm` // Optional: reduces bottom whitespace on mobile
                }}
            >
                <InvoicePreview data={invoiceData} />
            </div>
        </div>

      </main>
    </div>
  );
};

export default App;