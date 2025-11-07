function queryAction(res, error, rows, table) {
    if (error) {
        console.log(`DAO Error: ${error}`);
        res.status(500).json({
            message: 'error',
            table: table,
            error: error
        });
    } else {
        res.json(rows);
    }
}

module.exports = {
    queryAction
};
