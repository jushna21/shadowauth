const detectAnomaly = require("./anomalyDetector");

module.exports = function trustEngine(baseline, behavior) {
  return detectAnomaly(baseline, behavior);
};
