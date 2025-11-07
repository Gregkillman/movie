const con = require('../../config/dbconfig');

const actorDao = {
    table: 'actor',

    // 1. Get all actors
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

    // 2. Get one actor by ID
    findById: function (req, res) {
        const id = req.params.id;
        con.query(
            `SELECT * FROM ${this.table} WHERE actor_id = ?;`,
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

    // 3. Sort actors by a column (safe)
    sort: function (req, res) {
        const allowedSorters = ['actor_id', 'img_url', 'first_name', 'last_name', 'date_created', 'last_update'];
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

    // 4. Custom: Get all movies for an actor (using the pivot table)
    findMoviesByActor: function (req, res) {
        const id = req.params.id;
        const sql = `
            SELECT m.*
            FROM movie m
            JOIN movie_actor ma ON m.movie_id = ma.movie_id
            WHERE ma.actor_id = ?;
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

module.exports = actorDao;
