import { useCallback, useRef, useState } from 'react';
import { Camera, Upload, Image as ImageIcon, X, Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  isAnalyzing: boolean;
}

export function ImageUploader({ onImageSelect, isAnalyzing }: ImageUploaderProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
      onImageSelect(file);
    }
  }, [onImageSelect]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, [handleFile]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  }, [handleFile]);

  const clearPreview = useCallback(() => {
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
  }, []);

  return (
    <div className="w-full space-y-4">
      {/* Preview Area */}
      {preview ? (
        <div className="relative overflow-hidden rounded-2xl border-2 border-primary/20 bg-card shadow-soft animate-scale-in">
          <img
            src={preview}
            alt="Leaf preview"
            className="w-full h-64 sm:h-80 object-cover"
          />
          {!isAnalyzing && (
            <button
              onClick={clearPreview}
              className="absolute top-3 right-3 p-2 rounded-full bg-background/90 backdrop-blur-sm text-foreground hover:bg-background transition-colors shadow-md"
            >
              <X className="h-5 w-5" />
            </button>
          )}
          {isAnalyzing && (
            <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center">
              <div className="text-center space-y-3">
                <div className="relative inline-flex">
                  <div className="h-16 w-16 rounded-full border-4 border-primary/30 border-t-primary animate-spin" />
                  <Leaf className="absolute inset-0 m-auto h-6 w-6 text-primary" />
                </div>
                <p className="text-sm font-medium text-foreground">Analyzing leaf...</p>
                <p className="text-xs text-muted-foreground">Detecting diseases</p>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Drop Zone */
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={cn(
            "relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 transition-all duration-300",
            dragActive
              ? "border-primary bg-primary/10 scale-[1.02]"
              : "border-border hover:border-primary/50 hover:bg-muted/50"
          )}
        >
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
            <ImageIcon className="h-8 w-8 text-primary" />
          </div>
          <h3 className="mb-1 font-display text-lg font-semibold text-foreground">
            Upload Leaf Image
          </h3>
          <p className="mb-4 text-center text-sm text-muted-foreground">
            Drag and drop or tap to select
          </p>
          <p className="text-xs text-muted-foreground">
            JPG, PNG up to 10MB
          </p>
        </div>
      )}

      {/* Action Buttons */}
      {!preview && (
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="capture"
            className="flex-col h-auto py-4 gap-2"
            onClick={() => cameraInputRef.current?.click()}
          >
            <Camera className="h-6 w-6" />
            <span>Take Photo</span>
          </Button>
          <Button
            variant="upload"
            className="flex-col h-auto py-4 gap-2"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="h-6 w-6" />
            <span>Upload</span>
          </Button>
        </div>
      )}

      {/* Hidden Inputs */}
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleChange}
        className="hidden"
      />
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="hidden"
      />
    </div>
  );
}
