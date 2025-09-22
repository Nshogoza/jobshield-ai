"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Upload, FileText, X, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface FileUploadProps {
  onFileSelect: (file: File) => void
  selectedFile: File | null
  onFileRemove: () => void
  accept?: string
  maxSize?: number // in MB
}

export function FileUpload({
  onFileSelect,
  selectedFile,
  onFileRemove,
  accept = ".pdf,.png,.jpg,.jpeg,.gif,.bmp,.webp",
  maxSize = 10,
}: FileUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const validateFile = (file: File): string | null => {
    // Check file size
    if (file.size > maxSize * 1024 * 1024) {
      return `File size must be less than ${maxSize}MB`
    }

    // Check file type
    const allowedTypes = accept.split(",").map((type) => type.trim())
    const fileExtension = "." + file.name.split(".").pop()?.toLowerCase()
    const mimeType = file.type

    const isValidExtension = allowedTypes.some((type) => type === fileExtension)
    const isValidMimeType = allowedTypes.some((type) => {
      if (type.startsWith(".")) return false
      return mimeType.startsWith(type.replace("*", ""))
    })

    if (!isValidExtension && !isValidMimeType) {
      return "File type not supported. Please upload PDF, PNG, JPG, or other image files."
    }

    return null
  }

  const handleFileSelect = useCallback(
    (file: File) => {
      const validationError = validateFile(file)
      if (validationError) {
        setError(validationError)
        return
      }

      setError(null)
      onFileSelect(file)
    },
    [onFileSelect, maxSize, accept],
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragOver(false)

      const files = Array.from(e.dataTransfer.files)
      if (files.length > 0) {
        handleFileSelect(files[0])
      }
    },
    [handleFileSelect],
  )

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files
      if (files && files.length > 0) {
        handleFileSelect(files[0])
      }
    },
    [handleFileSelect],
  )

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const getFileIcon = (fileName: string) => {
    const extension = fileName.split(".").pop()?.toLowerCase()
    if (extension === "pdf") {
      return <FileText className="h-8 w-8 text-red-500" />
    }
    return <FileText className="h-8 w-8 text-secondary" />
  }

  if (selectedFile) {
    return (
      <Card className="border-green-200 bg-green-50 animate-zoom-in hover-glow">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <div className="animate-bounce-custom">
              {getFileIcon(selectedFile.name)}
            </div>
            <div className="flex-1 animate-slide-in-left">
              <p className="font-medium text-gray-900">{selectedFile.name}</p>
              <p className="text-sm text-gray-600">{formatFileSize(selectedFile.size)}</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onFileRemove}
              className="text-gray-500 hover:text-red-600 hover-rotate transition-colors duration-200"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <div
        className={cn(
          "border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 cursor-pointer hover-lift",
          isDragOver ? "border-blue-500 bg-blue-50 animate-pulse-subtle" : "border-gray-300 hover:border-blue-400 hover:bg-blue-50/50",
          error && "border-red-500 bg-red-50 animate-bounce-custom",
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => document.getElementById("file-upload")?.click()}
      >
        <Upload className={cn(
          "h-12 w-12 mx-auto mb-4 transition-all duration-300", 
          isDragOver ? "text-blue-600 animate-bounce-custom" : "text-gray-400 hover:text-blue-600"
        )} />
        <div className="space-y-2">
          <p className="text-lg font-medium text-gray-900 animate-fade-in-up">
            {isDragOver ? "Drop your file here" : "Upload Job Posting File"}
          </p>
          <p className="text-gray-600 animate-fade-in-up stagger-1">
            Drag and drop your file here, or{" "}
            <span className="text-blue-600 font-medium cursor-pointer hover:underline animate-wave">browse</span>
          </p>
          <p className="text-sm text-gray-500 animate-fade-in-up stagger-2">
            Supports PDF, PNG, JPG, and other image formats (max {maxSize}MB)
          </p>
        </div>
        <input type="file" accept={accept} onChange={handleInputChange} className="hidden" id="file-upload" />
      </div>

      {error && (
        <div className="flex items-center gap-2 text-destructive text-sm">
          <AlertCircle className="h-4 w-4" />
          {error}
        </div>
      )}
    </div>
  )
}
