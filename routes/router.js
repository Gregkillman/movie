const express = require('express')
const router = express.Router()
const PORT = process.env.PORT || 3000

router.get('/api', (req, res)=> {
   // res.send api')
   res.json({
    'All actor': `http://localhost:${PORT}/api/actor`,
    'All director': `http://localhost:${PORT}/api/director`,
    'All genre': `http://localhost:${PORT}/api/genre`,
    'All movie': `http://localhost:${PORT}/api/movie`,
    'All production': `http://localhost:${PORT}/api/production`,
    'All streaming_platform': `http://localhost:${PORT}/api/streaming_platform`
    


   })
})

const endpoints = [
    'actor',
    'director',
    'genre',
    'movie',
    'production',
    'streaming_platform'
]

//router.use('/api/actor', require('./api/actorRoutes'))
endpoints.forEach(endpoint => {
    router.use(`/api/${endpoint}`, require(`./api/${endpoint}Routes`))
})



// Error handling
router.use((req, res, next)=> {
    res.status(404)
    .send('<h1>404 Error This page does not exist</h1>')
})

module.exports = router