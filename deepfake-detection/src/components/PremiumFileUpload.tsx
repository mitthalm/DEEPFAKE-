import React, { useState, useCallback } from 'react';
import { Upload, File, X, Image, Video } from 'lucide-react';
import styles from './PremiumFileUpload.module.css';

interface PremiumFileUploadProps {
  onFileSelect: (file: File) => void;
  isProcessing: boolean;
  isDisabled: boolean;
}

const PremiumFileUpload: React.FC<PremiumFileUploadProps> = ({ 
  onFileSelect, 
  isProcessing, 
  isDisabled 
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (!isDisabled) {
      setIsDragOver(true);
    }
  }, [isDisabled]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    if (isDisabled) return;
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      const file = files[0];
      if (isValidFile(file)) {
        setSelectedFile(file);
        onFileSelect(file);
      }
    }
  }, [onFileSelect, isDisabled]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0 && !isDisabled) {
      const file = files[0];
      if (isValidFile(file)) {
        setSelectedFile(file);
        onFileSelect(file);
      }
    }
  }, [onFileSelect, isDisabled]);

  const isValidFile = (file: File): boolean => {
    // Only allow images and videos, no audio files
    const validTypes = [
      'image/jpeg', 'image/png', 'image/gif', 'image/webp',
      'video/mp4', 'video/avi', 'video/mov', 'video/wmv'
    ];
    return validTypes.includes(file.type) && file.size <= 100 * 1024 * 1024; // 100MB limit
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return <Image className="w-5 h-5" />;
    if (type.startsWith('video/')) return <Video className="w-5 h-5" />;
    return <File className="w-5 h-5" />;
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const removeFile = () => {
    setSelectedFile(null);
  };

  return (
    <div className={styles.uploadContainer}>
      {!selectedFile ? (
        <div
          className={`${styles.uploadArea} ${isDragOver ? styles.dragover : ''} ${isDisabled ? styles.disabled : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => !isDisabled && document.getElementById('file-input')?.click()}
        >
          <input
            id="file-input"
            type="file"
            className={styles.hiddenInput}
            onChange={handleFileSelect}
            accept="image/*,video/*"
            disabled={isProcessing || isDisabled}
          />
          <div className={styles.uploadContent}>
            <div className={styles.uploadIcon}>
              <Upload className={isDisabled ? styles.disabledIcon : ''} />
            </div>
            <div className={styles.uploadText}>
              <h3 className={styles.uploadTitle}>
                {isDisabled ? 'Upgrade Required' : 'Drop your file here'}
              </h3>
              <p className={styles.uploadSubtitle}>
                {isDisabled 
                  ? 'Free scan limit reached. Upgrade to continue scanning.' 
                  : 'or click to browse'
                }
              </p>
            </div>
            <div className={styles.uploadInfo}>
              <p>Supported formats:</p>
              <div className={styles.formatList}>
                <span className={styles.formatItem}>
                  <Image className="w-4 h-4" />
                  Images (JPG, PNG, GIF, WebP)
                </span>
                <span className={styles.formatItem}>
                  <Video className="w-4 h-4" />
                  Videos (MP4, AVI, MOV)
                </span>
              </div>
              <p className={styles.fileSizeLimit}>Maximum file size: 100MB</p>
            </div>
          </div>
        </div>
      ) : (
        <div className={styles.fileInfo}>
          <div className={styles.fileInfoContent}>
            <div className={styles.fileInfoLeft}>
              <div className={styles.fileIcon}>
                {getFileIcon(selectedFile.type)}
              </div>
              <div className={styles.fileDetails}>
                <p className={styles.fileName}>{selectedFile.name}</p>
                <p className={styles.fileSize}>{formatFileSize(selectedFile.size)}</p>
              </div>
            </div>
            {!isProcessing && (
              <button
                onClick={removeFile}
                className={styles.removeButton}
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PremiumFileUpload;
