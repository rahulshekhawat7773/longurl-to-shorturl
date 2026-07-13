const router = require("express").Router();

const { createShortUrl, redirectToOriginalUrl } = require("../controller/urlcontroller");

router.post("/short", createShortUrl);
router.get("/:shortUrl", redirectToOriginalUrl);

module.exports = router;
