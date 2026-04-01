import React, { useState, useCallback } from 'react';
import { Upload, File, X, Image, Video, Music } from 'lucide-react';
import styles from './FileUpload.module.css';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  isProcessing: boolean;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, isProcessing }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      const file = files[0];
      if (isValidFile(file)) {
        setSelectedFile(file);
        onFileSelect(file);
      }
    }
  }, [onFileSelect]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      if (isValidFile(file)) {
        setSelectedFile(file);
        onFileSelect(file);
      }
    }
  }, [onFileSelect]);

  const isValidFile = (file: File): boolean => {
    const validTypes = [
      'image/jpeg', 'image/png', 'image/gif', 'image/webp',
      'video/mp4', 'video/avi', 'video/mov', 'video/wmv',
      'audio/mp3', 'audio/wav', 'audio/m4a', 'audio/flac'
    ];
    return validTypes.includes(file.type) && file.size <= 100 * 1024 * 1024; // 100MB limit
  };

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return <Image className="w-5 h-5" />;
    if (type.startsWith('video/')) return <Video className="w-5 h-5" />;
    if (type.startsWith('audio/')) return <Music className="w-5 h-5" />;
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
    <div className={styles.fileUploadContainer}>
      {!selectedFile ? (
        <div
          className={`${styles.uploadArea} ${isDragOver ? styles.dragover : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => document.getElementById('file-input')?.click()}
        >
          <input
            id="file-input"
            type="file"
            className={styles.hiddenInput}
            onChange={handleFileSelect}
            accept="image/*,video/*,audio/*"
            disabled={isProcessing}
          />
          <div className={styles.uploadContent}>
            <Upload className={styles.uploadIcon} />
            <div>
              <p className={styles.uploadTitle}>Drop your file here</p>
              <p className={styles.uploadSubtitle}>or click to browse</p>
            </div>
            <div className={styles.uploadInfo}>
              <p>Supported formats: Images (JPG, PNG, GIF, WebP), Videos (MP4, AVI, MOV), Audio (MP3, WAV)</p>
              <p>Maximum file size: 100MB</p>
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
                <X />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
