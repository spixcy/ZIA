import React from 'react'

/**
 * Interactive transparent overlay button for one of the 12 month animal cards.
 * Sits precisely on top of the original scrapbook artwork sticker.
 */
export function ScrapbookMonthTile({
  month,
  isSelected,
  onSelect,
  hasPhoto,
  photoCount = 0,
  position
}) {
  const count = photoCount || (hasPhoto ? 1 : 0)
  const photoLabel =
    count > 1 ? `${count} photos added` : count === 1 ? 'Photo added' : 'No photo yet'

  return (
    <button
      type="button"
      className={`scrapbook-month-tile ${isSelected ? 'is-selected' : ''} ${hasPhoto ? 'has-memory' : ''}`}
      style={{
        left: position.left,
        top: position.top,
        width: position.width,
        height: position.height,
        '--sticker-tilt': `${month.tilt}deg`
      }}
      onClick={() => onSelect(month)}
      aria-label={`${month.name} (${month.animal}) - ${photoLabel}`}
      aria-pressed={isSelected}
      title={`${month.name} (${month.animal})`}
    >
      {/* Selected sticker highlight overlay */}
      <span className="month-sticker-border" aria-hidden="true" />

      {/* Cute mini photo indicator pip if a memory is saved for this month */}
      {hasPhoto && (
        <span
          className="month-has-photo-pin"
          title={count > 1 ? `${count} memories saved! 📷` : 'Memory saved! 📷'}
          aria-hidden="true"
        >
          {count > 1 ? `📷${count}` : '📷'}
        </span>
      )}

      {/* Selected indicator pin badge */}
      {isSelected && (
        <span className="month-selected-badge" aria-hidden="true">
          ✦
        </span>
      )}
    </button>
  )
}
