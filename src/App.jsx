import React, { useState } from 'react'
import { PasswordScreen } from './components/PasswordScreen'

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false)

  return (
    <div className="app-container">
      {isUnlocked ? (
        <main className="unlocked-main-area" aria-label="Unlocked website area">
          <sakuga-tabs className="unlocked-navigation" label="Main navigation">
            <option value="home" selected>Home</option>
            <option value="profile">Profile</option>
            <option value="settings">Settings</option>
          </sakuga-tabs>
        </main>
      ) : <PasswordScreen
        onUnlockSuccess={() => {
          setIsUnlocked(true)
        }}
      />}
    </div>
  )
}
