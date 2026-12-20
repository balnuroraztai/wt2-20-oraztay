function notFound(req, res, next) {
    const error = new Error('Page not found');

    error.status = 404;
    error.code = 'NotFound';

    next(error);
}

module.exports = notFound;