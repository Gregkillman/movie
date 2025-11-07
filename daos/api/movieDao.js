const con = require('../../config/dbconfig');
const { queryAction } = require('../../helpers/queryAction');

const movieDao = {
    table: 'movie',

    // 1. Get all movies
    findAll: function (req, res) {
        con.query(
            `SELECT * FROM ${this.table};`,
            (error, rows) => {
                queryAction(res, error, rows, this.table);
            }
        );
    },

    // 2. Get all movies (custom method)
    findMovieInfo: function (req, res) {
        const sql = `SELECT * FROM ${this.table};`;
        con.query(sql, (error, rows) => {
            queryAction(res, error, rows, this.table);
        });
    },

    // 3. Sort movies by a column (safe)
    sort: function (req, res) {
        const allowedSorters = [
            'movie_id', 'title', 'director_id', 'genre_id', 'production_id',
            'streaming_platform_id', 'date_created', 'last_update'
        ];
        const sorter = req.params.sorter;
        if (!allowedSorters.includes(sorter)) {
            return res.status(400).json({ error: 'Invalid sort column' });
        }
        con.query(
            `SELECT * FROM ${this.table} ORDER BY ${sorter};`,
            (error, rows) => {
                if (error) {
                    res.status(500).json({ error });
                } else {
                    res.json(rows);
                }
            }
        );
    },

    // 4. Get movies by actor_id
    findMovieByActorId: function (req, res) {
        const id = req.params.id;
        const sql = `
            SELECT m.* 
            FROM ${this.table} m
            JOIN movie_actor ma ON m.movie_id = ma.movie_id
            WHERE ma.actor_id = ?;
        `;
        con.query(sql, [id], (error, rows) => {
            queryAction(res, error, rows, this.table);
        });
    }
};

module.exports = movieDao;
