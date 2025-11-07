const router = require('express').Router();
const { genreDao: dao } = require('../../daos/dao');

// 1. Get all genres
router.get('/', (req, res) => {
    dao.findAll(req, res);
});

// 2. Get one genre by ID
router.get('/:id', (req, res) => {
    dao.findById(req, res);
});

// 3. Sort genres by a column
router.get('/sort/:sorter', (req, res) => {
    dao.sort(req, res);
});

// 4. Custom: Get all movies by a genre (using the pivot table)
router.get('/:id/movies', (req, res) => {
    dao.findMoviesByGenre(req, res);
});

module.exports = router;
