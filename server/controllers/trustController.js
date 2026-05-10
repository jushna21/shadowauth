const trustEngine = require("../shadowauth/trustEngine");

let baseline = null;

exports.collectBehavior = (req, res) => {
  if (!baseline) {
    baseline = {
      avgTypingSpeed: req.body.typing.length,
      avgMouseSpeed: req.body.mouse.length
    };
    return res.json({ message: "Baseline created" });
  }

  const trustScore = trustEngine(baseline, req.body);

  if (trustScore < 60) {
    return res.status(403).json({ message: "Suspicious behavior detected" });
  }

  res.json({ trustScore });
};
