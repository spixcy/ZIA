import React, { useState } from 'react'
import { PasswordScreen } from './components/PasswordScreen'

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false)

  return (
    <div className="app-container">
      {isUnlocked ? (
        <main className="unlocked-main-area" aria-label="Unlocked website area" />
      ) : <PasswordScreen
        onUnlockSuccess={() => {
          setIsUnlocked(true)
        }}
      />}
    </div>
  )
}
