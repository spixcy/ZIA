import React, { useRef, useState } from 'react'

/**
 * Interactive Photo Frame positioned over the large photo frame on the left page.
 * Manages photo display, upload, replacement, and deletion for the selected month.
 */
export function ScrapbookPhotoFrame({
  selectedMonth,
  photoData,
  onUploadPhoto,
  onDeletePhoto,
  onEmptyClick,
  onOpenZoom
}) {
  const fileInputRef = useRef(null)
  const [isHovered, setIsHovered] = useState(false)
  const [isDragOver, setIsDragOver] = useState(false)

  // Trigger file selection dialog
  const handleTriggerUpload = () => {
    if (!selectedMonth) {
      onEmptyClick?.()
      return
    }
    fileInputRef.current?.click()
  }

  // Handle selected image file
  const handleFileChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please choose an image file (JPEG, PNG, WEBP, etc.) ♡')
      return
    }

    const reader = new FileReader()
    reader.onload = (event) => {
      const dataUrl = event.target?.result
      if (dataUrl && selectedMonth) {
        onUploadPhoto(selectedMonth.id, dataUrl, file.name)
      }
    }
    reader.readAsDataURL(file)

    // Reset input value so re-uploading the same file still triggers onChange
    e.target.value = ''
  }

  // Handle drag and drop upload
  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragOver(false)
    if (!selectedMonth) {
      onEmptyClick?.()
      return
    }

    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader()
      reader.onload = (event) => {
        const dataUrl = event.target?.result
        if (dataUrl && selectedMonth) {
          onUploadPhoto(selectedMonth.id, dataUrl, file.name)
        }
      }
      reader.readAsDataURL(file)
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    if (selectedMonth) setIsDragOver(true)
  }

  const handleDragLeave = () => {
    setIsDragOver(false)
  }

  const handleDelete = (e) => {
    e.stopPropagation()
    if (!selectedMonth || !photoData) return
    if (window.confirm(`Remove photograph for ${selectedMonth.name}?`)) {
      onDeletePhoto(selectedMonth.id)
    }
  }

  const handleFrameClick = () => {
    if (!selectedMonth) {
      onEmptyClick?.()
    } else if (photoData) {
      onOpenZoom?.()
    } else {
      handleTriggerUpload()
    }
  }

  return (
    <div
      className={`scrapbook-photo-frame-area ${photoData ? 'has-image' : 'is-empty'} ${
        isDragOver ? 'is-drag-over' : ''
      }`}
      onClick={handleFrameClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      role="region"
      aria-label="Memory Photograph Frame"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleFrameClick()
        }
      }}
    >
      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        style={{ display: 'none' }}
        aria-hidden="true"
      />

      {/* Render uploaded photograph */}
      {photoData?.dataUrl ? (
        <div className="photo-display-container">
          <img
            key={`${selectedMonth?.id}-${photoData.updatedAt || ''}`}
            src={photoData.dataUrl}
            alt={`Memory for ${selectedMonth?.name || 'Selected Month'}`}
            className="photo-display-img"
            draggable="false"
          />

          {/* Subtle paper vignette overlay */}
          <div className="photo-vignette-overlay" aria-hidden="true" />

          {/* Month tag sticker on the photo */}
          <div className="photo-month-caption-tag" aria-hidden="true">
            <span className="month-tag-text">{selectedMonth?.name}</span>
            <span className="month-tag-icon">{selectedMonth?.emoji}</span>
          </div>

          {/* Action buttons revealed on hover */}
          <div
            className={`photo-hover-actions ${isHovered ? 'visible' : ''}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="photo-action-btn btn-change"
              onClick={handleTriggerUpload}
              title={`Change photo for ${selectedMonth?.name}`}
            >
              <span>📷 Change</span>
            </button>

            <button
              type="button"
              className="photo-action-btn btn-zoom"
              onClick={onOpenZoom}
              title="View full size"
            >
              <span>🔍 View</span>
            </button>

            <button
              type="button"
              className="photo-action-btn btn-remove"
              onClick={handleDelete}
              title={`Remove photo for ${selectedMonth?.name}`}
            >
              <span>🗑️</span>
            </button>
          </div>
        </div>
      ) : (
        /* Empty frame state */
        <div className="photo-empty-prompt">
          {selectedMonth ? (
            <div className="empty-month-active-hint">
              <span className="prompt-sparkle">✦</span>
              <span className="prompt-text">
                Click to add {selectedMonth.name}'s memory
              </span>
              <span className="prompt-subtext">or drag & drop a photo here</span>
            </div>
          ) : (
            <div className="empty-unselected-hint">
              <span className="prompt-subtext">Click to choose a month</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
