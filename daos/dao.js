const daoCommon = require('./common/daoCommon');

const directorDao = {
    ...daoCommon,
    ...require('./api/directorDao')
};

const genreDao = {
    ...daoCommon,
    ...require('./api/genreDao')
};

const movieDao = {
    ...daoCommon,
    ...require('./api/movieDao')
};

const productionDao = {
    ...daoCommon,
    ...require('./api/productionDao')
};

const streaming_platformDao = {
    ...daoCommon,
    ...require('./api/streaming_platformDao')
};

const actorDao = {
    ...daoCommon,
    ...require('./api/actorDao')
};

module.exports = {
    directorDao,
    genreDao,
    movieDao,
    productionDao,
    streaming_platformDao,
    actorDao
};