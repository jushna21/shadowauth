module.exports = function detectAnomaly(baseline, current) {
  let score = 100;

  if (Math.abs(baseline.avgTypingSpeed - current.typing.length) > 20)
    score -= 30;

  if (Math.abs(baseline.avgMouseSpeed - current.mouse.length) > 30)
    score -= 30;

  return score;
};
