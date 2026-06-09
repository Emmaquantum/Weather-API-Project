function errorHandler(err, req, res, next) {
    console.log(err.stack); 

    if (err.message.includes('no encontrada')){
        return res.status(404).json({ error: err.message });
    };

    if (err.message.includes('No se pudo conectar')) {
        return res.status(503).json({ error: err.message });
    };

    res.status(500).json({ error: 'Internal Server Error'});
};

module.exports = errorHandler;