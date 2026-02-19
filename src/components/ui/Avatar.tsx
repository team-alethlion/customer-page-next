import React from 'react';
import { getInitials, getBackgroundColor } from '../../utils/imageUtils';

interface AvatarProps {
  src?: string | null;
  name: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  shape?: 'circle' | 'square';
  className?: string;
  border?: boolean;
}

const Avatar: React.FC<AvatarProps> = ({ 
  src, 
  name, 
  size = 'md', 
  shape = 'circle',
  className = '',
  border = true
}) => {
  const sizeClasses = {
    xs: 'w-5 h-5 text-[8px]',
    sm: 'w-8 h-8 text-[10px]',
    md: 'w-10 h-10 text-xs',
    lg: 'w-16 h-16 text-lg',
    xl: 'w-24 h-24 text-2xl'
  };

  const shapeClasses = shape === 'circle' ? 'rounded-full' : 'rounded-lg';
  const borderClasses = border ? 'border border-gray-100 shadow-sm' : '';

  if (src && src.trim() !== '') {
    return (
      <img 
        src={src} 
        alt={name} 
        className={`${sizeClasses[size]} ${shapeClasses} ${borderClasses} object-cover flex-shrink-0 ${className}`}
        onError={(e) => {
          (e.target as HTMLImageElement).style.display = 'none';
          (e.target as HTMLImageElement).parentElement?.classList.add(getBackgroundColor(name));
        }}
      />
    );
  }

  return (
    <div 
      className={`${sizeClasses[size]} ${shapeClasses} ${borderClasses} ${getBackgroundColor(name)} text-white flex items-center justify-center font-bold uppercase flex-shrink-0 ${className}`}
      aria-label={name}
    >
      {getInitials(name)}
    </div>
  );
};

export default Avatar;
