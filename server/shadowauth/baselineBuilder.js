module.exports = function buildBaseline(data) {
  return {
    avgTypingSpeed: data.typing.length,
    avgMouseSpeed: data.mouse.length
  };
};
