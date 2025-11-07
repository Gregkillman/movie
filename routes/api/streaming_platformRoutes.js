const router = require('express').Router();
const { streaming_platformDao: dao } = require('../../daos/dao');

// 1. Get all streaming platforms
router.get('/', (req, res) => {
    dao.findAll(req, res);
});

// 2. Get one streaming platform by ID
router.get('/:id', (req, res) => {
    dao.findById(req, res);
});

// 3. Sort streaming platforms by a column
router.get('/sort/:sorter', (req, res) => {
    dao.sort(req, res);
});

// 4. Custom: Get all movies on a streaming platform (using the pivot table)
router.get('/:id/movies', (req, res) => {
    dao.findMoviesByStreamingPlatform(req, res);
});

module.exports = router;
