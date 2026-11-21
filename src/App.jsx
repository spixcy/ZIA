import React, { useState, useEffect } from 'react'
import { PasswordScreen } from './components/PasswordScreen'
import { MeadowHome } from './components/MeadowHome'
import { MusicPlayerProvider } from './context/MusicPlayerContext'
import { useMusicPlayer } from './context/MusicPlayerContext'

function AppContent() {
  const music = useMusicPlayer()
  // Check if URL has ?page=home or ?unlocked=true for direct testing
  const [isUnlocked, setIsUnlocked] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      return params.get('page') === 'home' || params.get('unlocked') === 'true'
    }
    return false
  })

  useEffect(() => {
    if (isUnlocked) music.play()
  }, [])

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
    music.revealAfterTransition()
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
      {isUnlocked ? (
        <MeadowHome onLockScreen={handleLock} />
      ) : (
        <PasswordScreen onUnlockSuccess={handleUnlock} />
      )}
    </div>
  )
}

export default function App() { return <MusicPlayerProvider><AppContent /></MusicPlayerProvider> }
