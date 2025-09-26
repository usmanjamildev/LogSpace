"use client"

import { useState, useEffect } from "react"

const FlashMessages = ({ messages, onDismiss }) => {
  const [visibleMessages, setVisibleMessages] = useState(messages)

  useEffect(() => {
    setVisibleMessages(messages)
  }, [messages])

  const handleDismiss = (index) => {
    setVisibleMessages((prev) => prev.filter((_, i) => i !== index))
    if (onDismiss) {
      onDismiss(index)
    }
  }

  if (!visibleMessages || visibleMessages.length === 0) {
    return null
  }

  return (
    <div className="flash-messages">
      {visibleMessages.map((message, index) => (
        <div key={index} className={`alert alert-${message.category} alert-dismissible fade show`} role="alert">
          {message.message}
          <button type="button" className="btn-close" onClick={() => handleDismiss(index)} aria-label="Close"></button>
        </div>
      ))}
    </div>
  )
}

export default FlashMessages
