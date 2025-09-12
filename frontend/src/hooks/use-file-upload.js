"use client";
import { useCallback, useRef, useState } from "react";

export const useFileUpload = (options = {}) => {
  const {
    maxFiles = Infinity,
    maxSize = Infinity,
    accept = "*",
    multiple = false,
    initialFiles = [],
    onFilesChange,
    onFilesAdded,
  } = options;

  const [state, setState] = useState({
    files: initialFiles.map((file) => ({
      file,
      id: file.id,
      preview: file.url,
    })),
    isDragging: false,
    errors: [],
  });

  const inputRef = useRef(null);

  const validateFile = useCallback((file) => {
    const fileSize = file instanceof File ? file.size : file.size;
    if (fileSize > maxSize) {
      return `File "${file.name}" exceeds the maximum size of ${formatBytes(maxSize)}.`;
    }

    if (accept !== "*") {
      const acceptedTypes = accept.split(",").map((t) => t.trim());
      const fileType = file instanceof File ? file.type || "" : file.type;
      const fileExtension = `.${(file instanceof File ? file.name : file.name).split(".").pop()}`;
      const isAccepted = acceptedTypes.some((type) => {
        if (type.startsWith(".")) return fileExtension.toLowerCase() === type.toLowerCase();
        if (type.endsWith("/*")) {
          const base = type.split("/")[0];
          return fileType.startsWith(`${base}/`);
        }
        return fileType === type;
      });
      if (!isAccepted) return `File "${file.name}" is not an accepted file type.`;
    }

    return null;
  }, [accept, maxSize]);

  const createPreview = useCallback((file) => {
    if (file instanceof File && file.type.startsWith("image/")) { // FIX: Only create preview for images
      return URL.createObjectURL(file);
    }
    return file.url || null; // Non-images get no preview
  }, []);

  const generateUniqueId = useCallback((file) => {
    return file instanceof File
      ? `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
      : file.id;
  }, []);

  const clearFiles = useCallback(() => {
    setState((prev) => {
      prev.files.forEach((f) => {
        if (f.preview && f.file instanceof File && f.file.type.startsWith("image/")) {
          URL.revokeObjectURL(f.preview);
        }
      });
      if (inputRef.current) inputRef.current.value = "";
      const newState = { ...prev, files: [], errors: [] };
      onFilesChange?.(newState.files);
      return newState;
    });
  }, [onFilesChange]);

  const addFiles = useCallback((newFiles) => {
    if (!newFiles || newFiles.length === 0) return;
    const list = Array.from(newFiles);
    const errors = [];
    setState((p) => ({ ...p, errors: [] }));

    if (!multiple) clearFiles();

    if (multiple && maxFiles !== Infinity && state.files.length + list.length > maxFiles) {
      errors.push(`You can only upload a maximum of ${maxFiles} files.`);
      setState((p) => ({ ...p, errors }));
      return;
    }

    const validFiles = [];
    list.forEach((file) => {
      const isDuplicate = state.files.some(
        (f) => f.file.name === file.name && f.file.size === file.size
      );
      if (isDuplicate) return;

      if (file.size > maxSize) {
        errors.push(multiple
          ? `Some files exceed the maximum size of ${formatBytes(maxSize)}.`
          : `File exceeds the maximum size of ${formatBytes(maxSize)}.`);
        return;
      }

      const err = validateFile(file);
      if (err) errors.push(err);
      else {
        validFiles.push({
          file,
          id: generateUniqueId(file),
          preview: createPreview(file), // Now only sets for images
        });
      }
    });

    if (validFiles.length > 0) {
      onFilesAdded?.(validFiles);
      setState((prev) => {
        const merged = !multiple ? validFiles : [...prev.files, ...validFiles];
        onFilesChange?.(merged);
        return { ...prev, files: merged, errors };
      });
    } else if (errors.length > 0) {
      setState((p) => ({ ...p, errors }));
    }

    if (inputRef.current) inputRef.current.value = "";
  }, [
    state.files.length,
    maxFiles,
    multiple,
    maxSize,
    validateFile,
    createPreview,
    generateUniqueId,
    clearFiles,
    onFilesChange,
    onFilesAdded,
  ]);

  const removeFile = useCallback((id) => {
    setState((prev) => {
      const toRemove = prev.files.find((f) => f.id === id);
      if (toRemove && toRemove.preview && toRemove.file instanceof File && toRemove.file.type.startsWith("image/")) {
        URL.revokeObjectURL(toRemove.preview);
      }
      const newFiles = prev.files.filter((f) => f.id !== id);
      onFilesChange?.(newFiles);
      return { ...prev, files: newFiles, errors: [] };
    });
  }, [onFilesChange]);

  const clearErrors = useCallback(() => setState((p) => ({ ...p, errors: [] })), []);

  const handleDragEnter = useCallback((e) => { e.preventDefault(); e.stopPropagation(); setState((p) => ({ ...p, isDragging: true })); }, []);
  const handleDragLeave = useCallback((e) => {
    e.preventDefault(); e.stopPropagation();
    if (e.currentTarget.contains(e.relatedTarget)) return;
    setState((p) => ({ ...p, isDragging: false }));
  }, []);
  const handleDragOver = useCallback((e) => { e.preventDefault(); e.stopPropagation(); }, []);
  const handleDrop = useCallback((e) => {
    e.preventDefault(); e.stopPropagation(); setState((p) => ({ ...p, isDragging: false }));
    if (inputRef.current?.disabled) return;
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      if (!multiple) addFiles([e.dataTransfer.files[0]]);
      else addFiles(e.dataTransfer.files);
    }
  }, [addFiles, multiple]);

  const handleFileChange = useCallback((e) => {
    if (e.target.files && e.target.files.length > 0) addFiles(e.target.files);
  }, [addFiles]);

  const openFileDialog = useCallback(() => { inputRef.current?.click(); }, []);
  const getInputProps = useCallback((props = {}) => ({
    ...props,
    type: "file",
    onChange: handleFileChange,
    accept: props.accept || accept,
    multiple: props.multiple !== undefined ? props.multiple : multiple,
    ref: inputRef,
  }), [accept, multiple, handleFileChange]);

  return [
    state,
    {
      addFiles,
      removeFile,
      clearFiles,
      clearErrors,
      handleDragEnter,
      handleDragLeave,
      handleDragOver,
      handleDrop,
      handleFileChange,
      openFileDialog,
      getInputProps,
    },
  ];
};

export const formatBytes = (bytes, decimals = 2) => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${Number.parseFloat((bytes / Math.pow(k, i)).toFixed(dm))}${sizes[i]}`;
};
