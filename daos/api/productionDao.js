const con = require('../../config/dbconfig');

const productionDao = {
    table: 'production',

    // 1. Get all productions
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

    // 2. Get one production by ID
    findById: function (req, res) {
        const id = req.params.id;
        con.query(
            `SELECT * FROM ${this.table} WHERE production_id = ?;`,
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

    // 3. Sort productions by a column
    sort: function (req, res) {
        const sorter = req.params.sorter;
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

    // 4. Custom: Get all movies by a production (using the pivot table)
    findMoviesByProduction: function (req, res) {
        const id = req.params.id;
        const sql = `
            SELECT m.*
            FROM movie m
            JOIN movie_production mp ON m.movie_id = mp.movie_id
            WHERE mp.production_id = ?;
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

module.exports = productionDao;
