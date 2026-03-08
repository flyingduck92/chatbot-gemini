document.addEventListener('DOMContentLoaded', () => {
  const chatForm = document.getElementById('chat-form')
  const userInput = document.getElementById('user-input')
  const chatBox = document.getElementById('chat-box')

  chatForm.addEventListener('submit', async (e) => {
    e.preventDefault()

    const userMessage = userInput.value.trim()
    if (!userMessage) return

    // Add user's message to chat box
    addMessageToChatBox('user', userMessage)
    userInput.value = ''

    // Show "Thinking..." message
    const thinkingMessage = addMessageToChatBox('bot', 'Gemini is thinking...')

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          conversation: [{ role: 'user', text: userMessage }],
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        thinkingMessage.textContent = `Error: ${errorData.error || 'Failed to get response from server.'}`
        return
      }

      const data = await response.json()

      if (data.result) {
        // Replace "Thinking..." with the actual response
        thinkingMessage.innerHTML = data.result
      } else {
        thinkingMessage.textContent = 'Sorry, no response received.'
      }
    } catch (error) {
      console.error('Error:', error)
      thinkingMessage.textContent = 'Failed to get response from server.'
    }
  })

  function addMessageToChatBox(role, text) {
    const messageElement = document.createElement('div')
    messageElement.classList.add('message', `${role}-message`)
    messageElement.textContent = text
    chatBox.appendChild(messageElement)
    chatBox.scrollTop = chatBox.scrollHeight // Scroll to the bottom
    return messageElement
  }
})
