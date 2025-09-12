import { AlertCircle as AlertCircleIcon, File as FileIcon, ImageUp as ImageUpIcon, X as XIcon } from "lucide-react";
import { useEffect } from "react";
import { useFileUpload } from "@/hooks/use-file-upload";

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
    if (selectedFile && onFileChange) onFileChange(selectedFile);
    if (files.length === 0 && onFileRemove) onFileRemove();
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
          className="relative flex min-h-48 flex-col items-center justify-center overflow-hidden rounded-lg border border-dashed p-4 transition-colors hover:bg-accent/50 data-[dragging=true]:bg-accent/50 focus:outline-none"
        >
          <input {...getInputProps()} className="sr-only" aria-label="Upload file" />

          {previewUrl ? (
            <div className="absolute inset-0">
              <img src={previewUrl} alt={selectedFile?.name || "Uploaded image"} className="size-full object-cover" />
            </div>
          ) : selectedFile ? (
            <div className="flex flex-col items-center justify-center p-3 text-center">
              <FileIcon className="mb-2 size-8 text-muted-foreground" aria-hidden="true" />
              <p className="break-all text-sm font-medium">{selectedFile.name}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {(selectedFile.size / 1024).toFixed(1)} KB
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center px-4 py-3 text-center">
              <div className="mb-2 flex size-10 shrink-0 items-center justify-center rounded-full border">
                <ImageUpIcon className="size-4 opacity-60" />
              </div>
              <p className="text-sm font-medium">Drop your file here or click to browse</p>
              <p className="text-xs text-muted-foreground">Max size: {maxSizeMB}MB</p>
            </div>
          )}
        </div>

        {selectedFile && (
          <div className="absolute right-3 top-3 z-10">
            <button
              type="button"
              className="flex size-8 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80 focus:outline-none"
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
        <div className="flex items-center gap-1 text-xs text-red-600 dark:text-red-400" role="alert">
          <AlertCircleIcon className="size-3 shrink-0" />
          <span>{errors[0]}</span>
        </div>
      )}
    </div>
  );
}
