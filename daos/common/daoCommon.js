const connect = require('../../config/dbconfig');
const { queryAction } = require('../../helpers/queryAction');

const daoCommon = {
    findAll: function (req, res) {
        connect.query(
            `SELECT * FROM ${this.table};`,
            (error, rows) => {
                queryAction(res, error, rows, this.table);
            }
        );
    },

    findById: function (req, res) {
        const id = req.params.id;
        if (!id) {
            return res.status(400).json({ error: 'Invalid ID' });
        }
        connect.query(
            `SELECT * FROM ${this.table} WHERE ${this.table}_id = ?;`,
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

    sort: function (req, res) {
        const sorter = req.params.sorter;
        connect.query(
            `SELECT * FROM ${this.table} ORDER BY ${sorter};`,
            (error, rows) => {
                queryAction(res, error, rows, this.table);
            }
        );
    },

    create: function (req, res) {
        if (Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: true,
                message: "No fields to create"
            });
        }
        const fields = Object.keys(req.body);
        const values = Object.values(req.body);

        connect.query(
            `INSERT INTO ${this.table} SET ${fields.map(f => `${f} = ?`).join(', ')};`,
            values,
            (error, dbres) => {
                if (error) {
                    res.status(500).json({ error });
                } else {
                    res.json({
                        lastId: dbres.insertId
                    });
                }
            }
        );
    }
};

module.exports = daoCommon;
