const redisClient = require("../config/redis");

class CacheService {
    async get(key){
        console.log("Dentro de get: typeof redisClient", typeof redisClient);
        console.log("redisClient.get?", typeof redisClient.get);
        try {
            const data = await redisClient.get(key);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Cache get error', error);
            return null; // fallback: si Redis falla, como si no hubiera caché
        }
    }

    async set(key, value, ttlSeconds) {
        console.log("=== DENTRO DE SET ===");
        console.log("Tipo de redisClient:", typeof redisClient);
        console.log("redisClient.set?", typeof redisClient.set);
        try {
            await redisClient.set(key, JSON.stringify(value),{
                EX: ttlSeconds
            });
        } catch (error) {
            console.log('Cache set error:', error);
            // No lanzamos el error para que la petición continúe sin caché
        }
    }
}

module.exports = new CacheService();