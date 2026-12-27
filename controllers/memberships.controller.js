const repository = require('../models/memberships.repository');

async function join(req, res, next) {
    try {
        const { studentId } = req.body;
        const { id: clubId } = req.params;

        const uuidPattern =
            /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

        if (!uuidPattern.test(studentId || '')) {
            const error = new Error('Invalid student ID format');
            error.status = 400;
            throw error;
        }

        const membership = await repository.joinClub(
            studentId,
            clubId
        );

        res.status(201).json(membership);

    } catch (error) {
        next(error);
    }
}

module.exports = {
    join
};