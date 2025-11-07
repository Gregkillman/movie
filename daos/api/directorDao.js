const con = require('../../config/dbconfig');

const directorDao = {
    table: 'director',

    // 1. Get all directors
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

    // 2. Get one director by ID
    findById: function (req, res) {
        const id = req.params.id;
        con.query(
            `SELECT * FROM ${this.table} WHERE director_id = ?;`,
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

    // 3. Sort directors by a column (safe)
    sort: function (req, res) {
        const allowedSorters = ['director_id', 'first_name', 'last_name', 'date_created', 'last_update'];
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

    // 4. Custom: Get all movies by a director (using the pivot table)
    findMoviesByDirector: function (req, res) {
        const id = req.params.id;
        const sql = `
            SELECT m.*
            FROM movie m
            JOIN movie_director md ON m.movie_id = md.movie_id
            WHERE md.director_id = ?;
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

module.exports = directorDao;
