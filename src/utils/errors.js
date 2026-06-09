class AppError extends Error {
    constructor(message, statuscode){
        super(message);
        this.statusCode = statusCode;
        this.isOperational = true; // para distinguir errores conocidos de fallos de programación

    }
};

class NotFoundError extends AppError {
    constructor(message){
        super(message, 404);
    }
};

class ServiceUnavailableError extends AppError{
    constructor(message){
        super(message, 503);
    }
}

module.exports = { AppError, NotFoundError, ServiceUnavailableError }