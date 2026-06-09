const express = require('express');
const weatherService = require("../services/weatherService");
const cacheService = require("../services/cacheService");

const router = express.Router();
const CACHE_TTL = parseInt(process.env.CACHE_TTL_SECONDS || 43200);

router.get('/:city', async (req, res, next) => {
    const city = req.params.city;
    
    try {
        //1. Buscar en caché
        let weatherData = await cacheService.get(city);
        if (weatherData){
            return res.json({ source: 'cache', data: weatherData });
        };

        //2. No estaba en caché -> llamar a API externa
        weatherData = await weatherService.fetchWeather(city);

        //3. Guardar en caché
        await cacheService.set(city, weatherData, CACHE_TTL);

        //4. Responder
        res.json({ source: 'api', data:weatherData });
    } catch (error){
        next(error); //pasa al errorHandler
    }
});

module.exports = router;
