import React, { useState, useRef, useEffect } from 'react';

interface ActionOption {
  label: string;
  onClick: () => void;
  icon?: React.ReactNode;
  variant?: 'danger' | 'default';
  disabled?: boolean;
}

interface ActionMenuProps {
  trigger: React.ReactNode;
  options: ActionOption[];
  align?: 'left' | 'right';
  title?: string;
}

const ActionMenu: React.FC<ActionMenuProps> = ({ trigger, options, align = 'right', title }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
        {trigger}
      </div>

      {isOpen && (
        <div className={`absolute top-full mt-2 w-56 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl z-50 py-2 ${align === 'right' ? 'right-0' : 'left-0'}`}>
          {title && (
            <div className="px-4 py-2 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider border-b border-gray-50 dark:border-gray-700 mb-1">
              {title}
            </div>
          )}
          {options.map((option, idx) => (
            <button
              key={idx}
              disabled={option.disabled}
              onClick={() => {
                if (!option.disabled) {
                  option.onClick();
                  setIsOpen(false);
                }
              }}
              className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors
                ${option.variant === 'danger' 
                  ? 'text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20' 
                  : 'text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700'}
                ${option.disabled ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}
              `}
            >
              {option.icon && <span className="text-gray-400 dark:text-gray-500">{option.icon}</span>}
              <span className="flex-1 text-left">{option.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ActionMenu;