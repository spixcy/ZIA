import React, { useState, useEffect, useRef } from 'react'
import { PasswordScreen } from './components/PasswordScreen'
import { MeadowHome } from './components/MeadowHome'
import { GlobalMusicPlayer } from './components/GlobalMusicPlayer'

export default function App() {
  // Check if URL has ?page=home or ?unlocked=true for direct testing
  const [isUnlocked, setIsUnlocked] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      return params.get('page') === 'home' || params.get('unlocked') === 'true'
    }
    return false
  })
  const audioRef = useRef(null)
  const [playBlocked, setPlayBlocked] = useState(false)

  const startMusic = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.35
    audio.play().then(() => setPlayBlocked(false)).catch(() => setPlayBlocked(true))
  }

  // Keep URL query param synced if changed
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search)
      setIsUnlocked(params.get('page') === 'home' || params.get('unlocked') === 'true')
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const handleUnlock = () => {
    setIsUnlocked(true)
    const url = new URL(window.location.href)
    url.searchParams.set('page', 'home')
    window.history.pushState({}, '', url)
  }

  const handleLock = () => {
    setIsUnlocked(false)
    const url = new URL(window.location.href)
    url.searchParams.delete('page')
    url.searchParams.delete('unlocked')
    window.history.pushState({}, '', url)
  }

  return (
    <div className="app-container">
      <audio ref={audioRef} src="/music/our-song.mp3" loop preload="auto" />
      <GlobalMusicPlayer audioRef={audioRef} playBlocked={playBlocked} onPlayBlocked={setPlayBlocked} />
      {isUnlocked ? (
        <MeadowHome onLockScreen={handleLock} />
      ) : (
        <PasswordScreen onUnlockSuccess={handleUnlock} onCorrectPassword={startMusic} />
      )}
    </div>
  )
}
