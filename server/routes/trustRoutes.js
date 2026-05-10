const router = require("express").Router();
const trustController = require("../controllers/trustController");

router.post("/collect", trustController.collectBehavior);

module.exports = router;
