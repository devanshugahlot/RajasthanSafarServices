import React, { createContext, useContext, useState, useCallback } from 'react';

const EnquiryContext = createContext(null);

export function EnquiryProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState({
    destination: '',
    date: '',
    travellers: '2',
    packageName: '',
    message: '',
  });

  const openEnquiry = useCallback((options = {}) => {
    setPrefill({
      destination: options.destination || '',
      date: options.date || '',
      travellers: options.travellers || '2',
      packageName: options.packageName || '',
      message: options.message || '',
    });
    setIsOpen(true);
  }, []);

  const closeEnquiry = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <EnquiryContext.Provider value={{ isOpen, prefill, openEnquiry, closeEnquiry }}>
      {children}
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error('useEnquiry must be used inside EnquiryProvider');
  return ctx;
}
