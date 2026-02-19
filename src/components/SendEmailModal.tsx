import React, { useState, useEffect } from 'react';
import { X, Mail, Send } from 'lucide-react';
import { Customer } from '../types';

interface SendEmailModalProps {
  isOpen: boolean;
  onClose: () => void;
  customer: Customer | null;
  onSend: (customerId: string, subject: string, body: string) => void;
}

const SendEmailModal: React.FC<SendEmailModalProps> = ({ isOpen, onClose, customer, onSend }) => {
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');

  useEffect(() => {
    if (isOpen) {
      setSubject('');
      setBody('');
    }
  }, [isOpen]);

  if (!isOpen || !customer) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (subject.trim() && body.trim()) {
      onSend(customer.id, subject, body);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div 
        className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      <div className="relative bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-2xl w-full overflow-hidden animate-in fade-in zoom-in-95 duration-200 transition-colors">
        <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between bg-white dark:bg-gray-800">
          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
            <Mail size={20} />
            <h3 className="font-bold text-gray-900 dark:text-white">Send Email</h3>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors p-1">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-4">
            <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-900/30 rounded-lg border border-blue-100 dark:border-blue-800/50 mb-2">
              <img src={customer.avatar} alt="" className="w-10 h-10 rounded-full border-2 border-white dark:border-gray-700 shadow-sm" />
              <div>
                <p className="text-sm font-bold text-gray-900 dark:text-white">{customer.name}</p>
                <p className="text-xs text-blue-600 dark:text-blue-400 truncate max-w-[300px]">{customer.email}</p>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="email-subject" className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Subject
              </label>
              <input
                id="email-subject"
                type="text"
                autoFocus
                className="w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400"
                placeholder="Message Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="email-body" className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Message Body
              </label>
              <textarea
                id="email-body"
                className="w-full h-48 px-4 py-3 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none placeholder:text-gray-300 dark:placeholder:text-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                placeholder="Compose your email..."
                value={body}
                onChange={(e) => setBody(e.target.value)}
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
              disabled={!subject.trim() || !body.trim()}
              className="flex items-center gap-2 px-6 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg shadow-sm transition-all"
            >
              <Send size={16} />
              Send Email
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SendEmailModal;