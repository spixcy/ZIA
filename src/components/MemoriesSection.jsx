import React, { useState } from 'react'

export function MemoriesSection({ onBack }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null)

  // 6 aesthetic placeholder Polaroid frames ready for her photos
  const photoPlaceholders = [
    { id: 1, title: 'Summer Memories', date: 'July 2024', tag: 'Special Day 🌸', rotation: -3 },
    { id: 2, title: 'Seaside Sunset', date: 'August 2024', tag: 'Golden Hour 🌅', rotation: 2 },
    { id: 3, title: 'Coffee & Walks', date: 'September 2024', tag: 'Sweet Moments ☕', rotation: -2 },
    { id: 4, title: 'Laughing Together', date: 'October 2024', tag: 'Best Smiles ✨', rotation: 4 },
    { id: 5, title: 'Cozy Winter Days', date: 'November 2024', tag: 'Warm & Comfy ❄️', rotation: -1 },
    { id: 6, title: 'Your Birthday Celebration', date: 'December 2024', tag: 'Only For Zia 🎂', rotation: 3 },
  ]

  return (
    <div className="section-overlay-backdrop" role="dialog" aria-modal="true" aria-label="Memories Gallery">
      <div className="section-modal-container memories-modal-container">
        {/* Header navigation */}
        <div className="section-modal-header">
          <button
            type="button"
            className="back-to-meadow-btn"
            onClick={onBack}
            aria-label="Back to Meadow"
          >
            <span className="back-arrow">←</span>
            <span>Back to Meadow 🌿</span>
          </button>
          <div className="section-title-wrap">
            <h1 className="section-script-title">memories</h1>
            <p className="section-subtitle">Moments captured in time — waiting for our favourite photos ♡</p>
          </div>
        </div>

        {/* Polaroids Grid */}
        <div className="polaroid-scrapbook-grid">
          {photoPlaceholders.map((photo) => (
            <div
              key={photo.id}
              className="scrapbook-polaroid-card"
              style={{ transform: `rotate(${photo.rotation}deg)` }}
              onClick={() => setSelectedPhoto(photo)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedPhoto(photo)}
            >
              <div className="washi-tape-strip" aria-hidden="true" />
              <div className="polaroid-photo-frame">
                <div className="polaroid-placeholder-graphic">
                  <span className="placeholder-cam-icon">📷</span>
                  <span className="placeholder-tip">Add your photo here</span>
                </div>
              </div>
              <div className="polaroid-caption-area">
                <span className="polaroid-caption-title">{photo.title}</span>
                <span className="polaroid-caption-date">{photo.date}</span>
                <span className="polaroid-tag-pill">{photo.tag}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Photo inspect preview modal */}
        {selectedPhoto && (
          <div
            className="photo-lightbox-overlay"
            onClick={() => setSelectedPhoto(null)}
          >
            <div
              className="lightbox-polaroid-card"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="lightbox-photo-slot">
                <span className="lightbox-camera-icon">📷</span>
                <p className="lightbox-placeholder-hint">Photo placeholder for "{selectedPhoto.title}"</p>
                <p className="lightbox-sub">You can easily drop personal photographs into this slot anytime!</p>
              </div>
              <div className="lightbox-info">
                <h3>{selectedPhoto.title}</h3>
                <p>{selectedPhoto.date} • {selectedPhoto.tag}</p>
                <button
                  type="button"
                  className="close-lightbox-btn"
                  onClick={() => setSelectedPhoto(null)}
                >
                  Close Photo ♡
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
