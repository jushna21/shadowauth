let typingData = [];

export function trackTyping(e) {
  typingData.push({
    key: e.key,
    time: Date.now()
  });
}

export function getTypingData() {
  return typingData.splice(0);
}
