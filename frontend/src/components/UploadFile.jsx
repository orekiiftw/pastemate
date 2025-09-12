import { AlertCircleIcon, ImageUpIcon, XIcon } from "lucide-react";
import { useEffect } from "react";
import { useFileUpload } from "@/hooks/use-file-upload"; 

// Hardcoded file icon (guaranteed to show)
const FileIconSVG = () => (
  <svg aria-hidden="true" className="size-10 mb-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

export default function UploadFile({ onFileChange, onFileRemove, isUploaded }) {
  const maxSizeMB = 5;
  const maxSize = maxSizeMB * 1024 * 1024; 

  const [
    { files, isDragging, errors },
    {
      handleDragEnter,
      handleDragLeave,
      handleDragOver,
      handleDrop,
      openFileDialog,
      removeFile,
      getInputProps,
    },
  ] = useFileUpload({
    maxSize,
    multiple: false,
  });

  const previewUrl = files[0]?.preview || null;
  const selectedFile = files[0]?.file || null;

  useEffect(() => {
    if (selectedFile && onFileChange) {
      onFileChange(selectedFile);
    }
    if (files.length === 0 && onFileRemove) {
      onFileRemove();
    }
  }, [files, onFileChange, onFileRemove, selectedFile]);

  useEffect(() => {
    if (isUploaded && files.length > 0) {
      removeFile(files[0].id);
    }
  }, [isUploaded, files, removeFile]);

  return (
    <div className="flex flex-col gap-2">
      <div className="relative">
        <div
          role="button"
          tabIndex={0} 
          onClick={openFileDialog}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') openFileDialog(); }}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          data-dragging={isDragging || undefined}
          className={`
            relative flex min-h-52 flex-col items-center justify-center overflow-hidden rounded-xl
            border-2 border-dashed border-white/20 bg-white/5 backdrop-blur-xl p-4 transition-colors
            cursor-pointer hover:border-cyan-400/50
            data-[dragging=true]:bg-white/10 data-[dragging=true]:border-cyan-400
            ${selectedFile ? 'has-file' : ''} ${previewUrl ? 'has-image-preview' : ''}
          `}
        >
          <input {...getInputProps()} className="sr-only" aria-label="Upload file" />

          {previewUrl ? ( // Only for images
            <div className="absolute inset-0">
              <img
                src={previewUrl}
                alt={selectedFile?.name || "Uploaded image"}
                className="size-full object-cover"
              />
            </div>
          ) : selectedFile ? ( // For non-images: icon + size centered
            <div className="flex flex-col items-center justify-center text-center p-4">
              <FileIconSVG />
              <p className="text-sm font-medium text-gray-300 break-all px-2">
                {selectedFile.name}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {(selectedFile.size / 1024).toFixed(1)} KB
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center px-4 py-3 text-center">
              <div
                className="mb-2 flex size-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5"
                aria-hidden="true"
              >
                <ImageUpIcon className="size-4 opacity-60" />
              </div>
              <p className="mb-1.5 text-sm font-medium text-gray-300">
                Drop your file here or click to browse
              </p>
              <p className="text-xs text-gray-500">
                Max size: {maxSizeMB}MB
              </p>
            </div>
          )}
        </div>

        {selectedFile && (
          <div className="absolute top-4 right-4 z-10">
            <button
              type="button"
              className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white transition-all outline-none hover:bg-black/80"
              onClick={(e) => {
                  e.stopPropagation(); 
                  removeFile(files[0]?.id);
              }}
              aria-label="Remove file"
            >
              <XIcon className="size-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {errors.length > 0 && (
        <div className="flex items-center gap-1 text-xs text-red-400" role="alert">
          <AlertCircleIcon className="size-3 shrink-0" />
          <span>{errors[0]}</span>
        </div>
      )}
    </div>
  );
}
