import React, { useState } from 'react'
import { PasswordScreen } from './components/PasswordScreen'

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false)

  return (
    <div className="app-container">
      <PasswordScreen
        onUnlockSuccess={() => {
          setIsUnlocked(true)
        }}
      />
    </div>
  )
}
