const con = require('../../config/dbconfig');

const streaming_platformDao = {
    table: 'streaming_platform',

    // 1. Get all streaming platforms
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

    // 2. Get one streaming platform by ID
    findById: function (req, res) {
        const id = req.params.id;
        con.query(
            `SELECT * FROM ${this.table} WHERE streaming_platform_id = ?;`,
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

    // 3. Sort streaming platforms by a column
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

    // 4. Custom: Get all movies on a streaming platform (using the pivot table)
    findMoviesByStreamingPlatform: function (req, res) {
        const id = req.params.id;
        const sql = `
            SELECT m.*
            FROM movie m
            JOIN movie_streaming_platform msp ON m.movie_id = msp.movie_id
            WHERE msp.streaming_platform_id = ?;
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

module.exports = streaming_platformDao;
