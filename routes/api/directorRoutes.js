const router = require('express').Router();
const { directorDao: dao } = require('../../daos/dao');

// 1. Get all directors
router.get('/', (req, res) => {
    dao.findAll(req, res);
});

// 2. Get one director by ID
router.get('/:id', (req, res) => {
    dao.findById(req, res);
});

// 3. Sort directors by a column
router.get('/sort/:sorter', (req, res) => {
    dao.sort(req, res);
});

// 4. Custom: Get all movies by a director (using the pivot table)
router.get('/:id/movies', (req, res) => {
    dao.findMoviesByDirector(req, res);
});

module.exports = router;
