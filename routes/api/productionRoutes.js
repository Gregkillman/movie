const router = require('express').Router();
const { productionDao: dao } = require('../../daos/dao');

// 1. Get all productions
router.get('/', (req, res) => {
    dao.findAll(req, res);
});

// 2. Get one production by ID
router.get('/:id', (req, res) => {
    dao.findById(req, res);
});

// 3. Sort productions by a column
router.get('/sort/:sorter', (req, res) => {
    dao.sort(req, res);
});

// 4. Custom: Get all movies by a production (using the pivot table)
router.get('/:id/movies', (req, res) => {
    dao.findMoviesByProduction(req, res);
});

module.exports = router;
