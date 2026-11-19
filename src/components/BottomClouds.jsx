import React from 'react'

export function BottomClouds() {
  return (
    <div className="bottom-clouds-container" aria-hidden="true">
      <svg
        className="clouds-svg"
        viewBox="0 0 1600 240"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Deep background cloud layer */}
        <path
          d="M0 240 V150 
             C 100 130, 200 160, 320 135 
             C 450 110, 580 150, 720 125 
             C 860 100, 1000 145, 1140 120 
             C 1280 95, 1420 135, 1600 120 
             V240 Z"
          fill="#fac5cd"
          opacity="0.45"
        />

        {/* Mid cloud layer with fluffy rounded arcs */}
        <path
          d="M0 240 V170 
             C 80 140, 160 140, 240 160 
             C 340 125, 460 125, 560 155 
             C 660 130, 780 130, 880 158 
             C 980 125, 1100 125, 1200 155 
             C 1300 130, 1440 130, 1600 160 
             V240 Z"
          fill="#fbb4bf"
          opacity="0.6"
        />

        {/* Foreground cloud layer with prominent scallops matching artwork */}
        <path
          d="M0 240 V195 
             C 60 165, 140 165, 200 185 
             C 270 150, 370 150, 440 180 
             C 520 145, 640 145, 720 178 
             C 800 145, 920 145, 1000 175 
             C 1080 150, 1180 150, 1260 182 
             C 1340 155, 1450 155, 1600 185 
             V240 Z"
          fill="#f8a7b4"
          opacity="0.85"
        />
      </svg>

      {/* Decorative cloud sparkles and hearts */}
      <span className="cloud-deco heart-1">♡</span>
      <span className="cloud-deco star-1">✦</span>
      <span className="cloud-deco heart-2">♡</span>
      <span className="cloud-deco star-2">✦</span>
      <span className="cloud-deco heart-3">♡</span>
    </div>
  )
}
