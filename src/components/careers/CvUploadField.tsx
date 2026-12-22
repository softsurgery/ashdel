'use client'

import React, { useRef, useState } from 'react'
import { FileText, Loader2, Upload, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface CvUploadFieldProps {
  value?: number | null
  fileName?: string
  error?: string
  onUploaded: (mediaId: number | null, fileName: string) => void
  onError?: (message: string) => void
}

const MAX_CV_SIZE_BYTES = 5 * 1024 * 1024
const ACCEPTED_EXTENSIONS = /\.(pdf|doc|docx)$/i

/**
 * Custom CV / Resume upload field for FormBuilder.
 * Uploads the selected document to `/api/driver-applications/cv` and stores the Media ID.
 */
export function CvUploadField({ value, fileName, error, onUploaded, onError }: CvUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [uploading, setUploading] = useState(false)
  const [dragActive, setDragActive] = useState(false)

  const handleFile = async (file: File) => {
    if (file.size > MAX_CV_SIZE_BYTES) {
      onError?.('CV file must be 5 MB or smaller.')
      return
    }

    if (!ACCEPTED_EXTENSIONS.test(file.name)) {
      onError?.('Only PDF, DOC, or DOCX files are accepted.')
      return
    }

    setUploading(true)
    onError?.('')

    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/driver-applications/cv', {
        method: 'POST',
        body: formData,
      })

      const result = await response.json()
      if (!response.ok) {
        throw new Error(result?.error || 'Failed to upload CV.')
      }

      onUploaded(result.id as number, (result.filename as string) || file.name)
    } catch (err) {
      onError?.(err instanceof Error ? err.message : 'Unable to upload CV right now.')
    } finally {
      setUploading(false)
      if (inputRef.current) {
        inputRef.current.value = ''
      }
    }
  }

  const handleRemove = () => {
    onUploaded(null, '')
    onError?.('')
  }

  return (
    <div className="space-y-2">
      <input
        ref={inputRef}
        id="driver-cv-upload"
        type="file"
        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        className="sr-only"
        onChange={(e) => {
          const selected = e.target.files?.[0]
          if (selected) void handleFile(selected)
        }}
      />

      {value && fileName ? (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-sky-600/40 bg-sky-50/70 px-4 py-3 dark:bg-sky-950/30">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText className="h-5 w-5 shrink-0 text-sky-600 dark:text-sky-400" />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-[#0D1624] dark:text-white">
                {fileName}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">CV uploaded</p>
            </div>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleRemove}
            aria-label="Remove uploaded CV"
            className="shrink-0 text-slate-600 hover:text-destructive dark:text-slate-300"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <div
          role="button"
          tabIndex={0}
          onClick={() => !uploading && inputRef.current?.click()}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && !uploading) {
              e.preventDefault()
              inputRef.current?.click()
            }
          }}
          onDragOver={(e) => {
            e.preventDefault()
            setDragActive(true)
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={(e) => {
            e.preventDefault()
            setDragActive(false)
            const dropped = e.dataTransfer.files?.[0]
            if (dropped && !uploading) void handleFile(dropped)
          }}
          className={cn(
            'flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed px-4 py-6 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500',
            error
              ? 'border-destructive bg-destructive/5'
              : dragActive
                ? 'border-sky-500 bg-sky-50/70 dark:bg-sky-950/30'
                : 'border-slate-300 hover:border-sky-500 hover:bg-slate-100/70 dark:border-white/20 dark:hover:border-sky-400 dark:hover:bg-white/5',
          )}
        >
          {uploading ? (
            <>
              <Loader2 className="h-6 w-6 animate-spin text-sky-600 dark:text-sky-400" />
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                Uploading CV...
              </p>
            </>
          ) : (
            <>
              <Upload className="h-6 w-6 text-sky-600 dark:text-sky-400" />
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-[#0D1624] dark:text-white">
                  Click to upload or drag and drop your CV / Resume
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  PDF, DOC, or DOCX up to 5 MB (Optional)
                </p>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}
