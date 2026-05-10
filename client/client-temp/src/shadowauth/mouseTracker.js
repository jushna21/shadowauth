let mouseData = [];

export function trackMouse(e) {
  mouseData.push({
    x: e.clientX,
    y: e.clientY,
    time: Date.now()
  });
}

export function getMouseData() {
  return mouseData.splice(0);
}
