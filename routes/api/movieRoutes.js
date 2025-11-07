const router = require('express').Router();
const { movieDao: dao } = require('../../daos/dao');

// 1. Get all movies
router.get('/', (req, res) => {
    dao.findAll(req, res);
});

// 2. Get one movie by ID
router.get('/:id', (req, res) => {
    dao.findById(req, res);
});

// 3. Sort movies by a column
router.get('/sort/:sorter', (req, res) => {
    dao.sort(req, res);
});

// 4. Custom: Get all actors for a movie (using the pivot table)
router.get('/:id/actors', (req, res) => {
    dao.findActorsByMovie(req, res);
});

module.exports = router;
