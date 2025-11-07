const con = require('../../config/dbconfig');

const genreDao = {
    table: 'genre',

    // 1. Get all genres
    findAll: function (req, res) {
        con.query(
            `SELECT * FROM ${this.table};`,
            (error, rows) => {
                if (error) {
                    res.status(500).json({ error });
                } else {
                    res.json(rows);
                }
            }
        );
    },

    // 2. Get one genre by ID
    findById: function (req, res) {
        const id = req.params.id;
        con.query(
            `SELECT * FROM ${this.table} WHERE genre_id = ?;`,
            [id],
            (error, rows) => {
                if (error) {
                    res.status(500).json({ error });
                } else if (rows.length === 0) {
                    res.status(404).json({ error: 'Not found' });
                } else {
                    res.json(rows[0]);
                }
            }
        );
    },

    // 3. Sort genres by a column (safe)
    sort: function (req, res) {
        const allowedSorters = ['genre_id', 'genre', 'date_created', 'last_update'];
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

    // 4. Custom: Get all movies by a genre (using the pivot table)
    findMoviesByGenre: function (req, res) {
        const id = req.params.id;
        const sql = `
            SELECT m.*
            FROM movie m
            JOIN movie_genre mg ON m.movie_id = mg.movie_id
            WHERE mg.genre_id = ?;
        `;
        con.query(sql, [id], (error, rows) => {
            if (error) {
                res.status(500).json({ error });
            } else {
                res.json(rows);
            }
        });
    }
};

module.exports = genreDao;
