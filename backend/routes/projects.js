const express = require('express');
const router = express.Router();

router.get('/api/projects', (req, res) => {
    res.json(
        []
    )
})

module.exports = router;
