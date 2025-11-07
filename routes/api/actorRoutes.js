const router = require('express').Router();
const { actorDao: dao } = require('../../daos/dao');

// 1. Get all actors
router.get('/', (req, res) => {
    dao.findAll(req, res);
});

// 2. Get one actor by ID
router.get('/:id', (req, res) => {
    dao.findById(req, res);
});

// 3. Sort actors by a column
router.get('/sort/:sorter', (req, res) => {
    dao.sort(req, res);
});

// 4. Custom: Get all movies for an actor (using the pivot table)
router.get('/:id/movies', (req, res) => {
    dao.findMoviesByActor(req, res);
});

module.exports = router;
