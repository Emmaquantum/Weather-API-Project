const axios = require("axios");
const dotenv = require("dotenv");

dotenv.config();

const WEATHER_API_KEY = process.env.WEATHER_API_KEY;
const WEATHER_BASE_URL = process.env.WEATHER_BASE_URL;

class WeatherService {
    async fetchWeather(cityCode) {
        try {
            const url = `${WEATHER_BASE_URL}/${encodeURIComponent(cityCode)}?unitGroup=metric&key=${WEATHER_API_KEY}&contentType=json`;
            const response = await axios.get(url, { timeout: 50000});

            return {
                city: response.data.address,
                temperature: response.data.currentConditions?.temp,
                conditions: response.data.currentConditions?.conditions,
                humidity: response.data.currentConditions?.humidity,
                windSpeed: response.data.currentConditions?.windspeed,
                datetime: response.data.currentConditions?.datetime,
                resolvedAddress: response.data.resolvedAddress
            };
        } catch (error){
            if (error.response) {
                if (error.response.status == 404) {
                    throw new Error(`Ciudad "${cityCode}" no encontrada`);
                }
                throw new Error(`Error en API de clima: ${error.response.status} - ${error.response.statusText}`);
            } else if (error.request) {
                throw new Error('No se pudo conectar con el servicio de clima externo');
            } else {
                throw new Error(`Error al consultar el clima: ${error.message}`);
            }
        }
    }
}

module.exports = new WeatherService();