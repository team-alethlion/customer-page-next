import { useState, useCallback } from 'react';
import { fileToBase64, validateImage } from '../utils/imageUtils';

interface UseImageUploadResult {
  preview: string | null;
  error: string | null;
  isUploading: boolean;
  handleFileChange: (file: File | null) => Promise<string | null>;
  reset: () => void;
  setPreview: (url: string | null) => void;
}

export const useImageUpload = (initialPreview: string | null = null): UseImageUploadResult => {
  const [preview, setPreview] = useState<string | null>(initialPreview);
  const [error, setError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = useCallback(async (file: File | null): Promise<string | null> => {
    setError(null);
    if (!file) {
      setPreview(null);
      return null;
    }

    const validation = validateImage(file);
    if (!validation.valid) {
      setError(validation.error || 'Invalid image');
      return null;
    }

    setIsUploading(true);
    try {
      const base64 = await fileToBase64(file);
      setPreview(base64);
      return base64;
    } catch (err) {
      setError('Failed to process image');
      return null;
    } finally {
      setIsUploading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setPreview(null);
    setError(null);
    setIsUploading(false);
  }, []);

  return {
    preview,
    error,
    isUploading,
    handleFileChange,
    reset,
    setPreview
  };
};
