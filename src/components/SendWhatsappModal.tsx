import React, { useState, useEffect } from 'react';
import { X, MessageCircle, Send, Phone } from 'lucide-react';
import { Customer } from '../types';

interface SendWhatsappModalProps {
  isOpen: boolean;
  onClose: () => void;
  customer: Customer | null;
  onSend: (customerId: string, message: string) => void;
}

const SendWhatsappModal: React.FC<SendWhatsappModalProps> = ({ isOpen, onClose, customer, onSend }) => {
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (isOpen) {
      setMessage('');
    }
  }, [isOpen]);

  if (!isOpen || !customer) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSend(customer.id, message);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div 
        className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      <div className="relative bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-lg w-full overflow-hidden animate-in fade-in zoom-in-95 duration-200 transition-colors">
        <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between bg-white dark:bg-gray-800">
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
            <MessageCircle size={20} />
            <h3 className="font-bold text-gray-900 dark:text-white">Send WhatsApp Message</h3>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors p-1">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4">
            <div className="flex items-center justify-between p-3 bg-emerald-50 dark:bg-emerald-900/30 rounded-lg border border-emerald-100 dark:border-emerald-800/50">
              <div className="flex items-center gap-3">
                <img src={customer.avatar} alt="" className="w-10 h-10 rounded-full border-2 border-white dark:border-gray-700 shadow-sm" />
                <div>
                  <p className="text-sm font-bold text-gray-900 dark:text-white">{customer.name}</p>
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                    <Phone size={10} />
                    {customer.phone}
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-emerald-500 dark:text-emerald-400 uppercase tracking-widest bg-white dark:bg-gray-800 px-2 py-1 rounded border border-emerald-50 dark:border-emerald-900/50">Active</span>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="whatsapp-message" className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Message Content
              </label>
              <textarea
                id="whatsapp-message"
                autoFocus
                className="w-full h-32 px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all resize-none placeholder:text-gray-300 dark:placeholder:text-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                placeholder="Type your WhatsApp message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800/50 px-6 py-4 flex justify-end gap-3 border-t border-gray-100 dark:border-gray-700">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-semibold text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!message.trim()}
              className="flex items-center gap-2 px-6 py-2 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg shadow-sm transition-all shadow-emerald-200 dark:shadow-none"
            >
              <Send size={16} />
              Send to WhatsApp
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SendWhatsappModal;