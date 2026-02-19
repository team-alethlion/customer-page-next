import React, { useRef } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { useImageUpload } from '../../hooks/useImageUpload';

interface ImageUploadProps {
  label: string;
  onImageChange: (base64: string | null) => void;
  currentImage?: string | null;
  placeholderName?: string;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ 
  label, 
  onImageChange, 
  currentImage,
  placeholderName = 'New'
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { preview, error, isUploading, handleFileChange, setPreview } = useImageUpload(currentImage || null);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    const base64 = await handleFileChange(file);
    onImageChange(base64);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreview(null);
    onImageChange(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">{label}</label>
      <div 
        onClick={handleClick}
        className={`relative flex items-center gap-4 p-3 border-2 border-dashed rounded-lg cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-gray-700/50
          ${error ? 'border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-900/10' : 'border-gray-200 dark:border-gray-600'}
        `}
      >
        <input 
          type="file" 
          ref={fileInputRef}
          onChange={handleChange}
          accept="image/*"
          className="hidden"
        />

        <div className="relative group">
          {preview ? (
            <img src={preview} alt="Preview" className="w-12 h-12 rounded-lg object-cover border border-gray-200 dark:border-gray-600" />
          ) : (
            <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center text-gray-400 dark:text-gray-500">
              <ImageIcon size={20} />
            </div>
          )}
          {preview && (
            <button 
              onClick={handleClear}
              className="absolute -top-2 -right-2 bg-white dark:bg-gray-700 rounded-full p-0.5 shadow-md border border-gray-100 dark:border-gray-600 text-gray-400 hover:text-red-500 dark:hover:text-red-400"
            >
              <X size={12} />
            </button>
          )}
        </div>

        <div className="flex-1">
          <p className="text-xs font-medium text-gray-900 dark:text-white">{isUploading ? 'Uploading...' : 'Click to upload image'}</p>
          <p className="text-[10px] text-gray-500 dark:text-gray-400">JPG, PNG or SVG. Max 2MB.</p>
        </div>

        <Upload size={16} className="text-gray-300 dark:text-gray-500" />
      </div>
      {error && <p className="text-[10px] text-red-500 font-medium">{error}</p>}
    </div>
  );
};

export default ImageUpload;