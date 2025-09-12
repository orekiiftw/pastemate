import { AlertCircleIcon, FileIcon, ImageUpIcon, XIcon } from 'lucide-react';
import { useEffect } from 'react';
import { useFileUpload } from '@/hooks/use-file-upload';

export default function UploadFile({ onFileChange, onFileRemove }) {
  const maxSizeMB = 5;
  const maxSize = maxSizeMB * 1024 * 1024;

  const [{ files, isDragging, errors }, {
    handleDragEnter, handleDragLeave, handleDragOver, handleDrop,
    openFileDialog, removeFile, getInputProps,
  }] = useFileUpload({ maxSize, multiple: false });

  const selectedFile = files[0]?.file || null;
  const previewUrl = files[0]?.preview || null;

  useEffect(() => {                      // notify parent
    if (selectedFile) onFileChange?.(selectedFile);
    else onFileRemove?.();
  }, [selectedFile, onFileChange, onFileRemove]);

  return (
    <div className="flex flex-col gap-2">
      <div className="relative">
        {/* ===== Glass Dropzone ===== */}
        <div
          role="button"
          tabIndex={0}
          onClick={openFileDialog}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && openFileDialog()}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          data-dragging={isDragging || undefined}
          className={`
            relative flex min-h-[128px] items-center justify-center rounded-xl
            border-2 border-dashed border-white/20 bg-white/5
            backdrop-blur-xl transition-all
            hover:border-cyan-400/50
            data-[dragging=true]:border-cyan-400 data-[dragging=true]:bg-white/10
          `}
        >
          <input {...getInputProps()} className="sr-only" aria-label="Upload file" />

          {/* Preview / Icon / Prompt */}
          {previewUrl ? (
            <img src={previewUrl} alt="" className="absolute inset-0 size-full object-cover rounded-xl" />
          ) : selectedFile ? (
            <div className="flex flex-col items-center text-gray-300">
              <FileIcon className="size-8 mb-2" />
              <span className="text-sm font-medium">{selectedFile.name}</span>
              <span className="text-xs text-gray-500">{(selectedFile.size/1024).toFixed(1)} KB</span>
            </div>
          ) : (
            <div className="flex flex-col items-center text-gray-400">
              <ImageUpIcon className="size-8 mb-2" />
              <span className="text-sm">Drop file or click to browse</span>
              <span className="text-xs mt-1">Max {maxSizeMB} MB</span>
            </div>
          )}
        </div>

        {/* ===== Remove button ===== */}
        {selectedFile && (
          <button
            type="button"
            aria-label="Remove file"
            onClick={(e) => { e.stopPropagation(); removeFile(files[0].id); }}
            className="absolute top-3 right-3 grid h-7 w-7 place-items-center rounded-full bg-black/60 text-white hover:bg-black/80"
          >
            <XIcon className="size-4" />
          </button>
        )}
      </div>

      {/* ===== Errors ===== */}
      {errors.length > 0 && (
        <div className="flex items-center gap-2 text-sm text-red-400">
          <AlertCircleIcon className="size-4" />
          <span>{errors[0]}</span>
        </div>
      )}
    </div>
  );
}
