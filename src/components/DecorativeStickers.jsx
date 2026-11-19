import React from 'react'

export function DecorativeStickers() {
  return (
    <div className="stickers-canvas" aria-hidden="true">
      {/* Top-Left: Polaroid Photo */}
      <div className="sticker-item sticker-tl-polaroid">
        <img
          src="/assets/polaroid_tl_trans.png"
          alt=""
          className="sticker-img"
          draggable="false"
        />
        <span className="ambient-doodle doodle-sparkle-tl">✦</span>
        <span className="ambient-doodle doodle-heart-tl">♡</span>
      </div>

      {/* Mid-Left: Love Letter */}
      <div className="sticker-item sticker-ml-letter">
        <img
          src="/assets/letter_bl_trans.png"
          alt=""
          className="sticker-img"
          draggable="false"
        />
        <span className="ambient-doodle doodle-note-ml">♫</span>
        <span className="ambient-doodle doodle-heart-ml">♡</span>
      </div>

      {/* Top-Right: Love Letter & Music Notes */}
      <div className="sticker-item sticker-tr-letter">
        <img
          src="/assets/letter_tr_trans.png"
          alt=""
          className="sticker-img"
          draggable="false"
        />
        <span className="ambient-doodle doodle-note-tr">♪</span>
        <span className="ambient-doodle doodle-sparkle-tr">✨</span>
      </div>

      {/* Mid-Right: Kawaii Headphones */}
      <div className="sticker-item sticker-mr-headphones">
        <img
          src="/assets/headphones_trans.png"
          alt=""
          className="sticker-img"
          draggable="false"
        />
        <span className="ambient-doodle doodle-heart-mr">♡</span>
        <span className="ambient-doodle doodle-sparkle-mr">✦</span>
      </div>

      {/* Bottom-Right: Stacked Polaroids */}
      <div className="sticker-item sticker-br-polaroid">
        <img
          src="/assets/polaroid_br_trans.png"
          alt=""
          className="sticker-img"
          draggable="false"
        />
        <span className="ambient-doodle doodle-sparkle-br">✦</span>
        <span className="ambient-doodle doodle-heart-br">♡</span>
      </div>

      {/* Scattered Ambient Kawaii Symbols for Homogeneous Balance */}
      <div className="ambient-scatter">
        <span className="scatter-symbol s-1">♪</span>
        <span className="scatter-symbol s-2">♡</span>
        <span className="scatter-symbol s-3">✦</span>
        <span className="scatter-symbol s-4">♫</span>
        <span className="scatter-symbol s-5">♡</span>
        <span className="scatter-symbol s-6">✨</span>
        <span className="scatter-symbol s-7">♡</span>
        <span className="scatter-symbol s-8">✦</span>
      </div>
    </div>
  )
}
