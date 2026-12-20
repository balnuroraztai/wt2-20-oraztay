const { calculateAttendance } = require('../lib/calculator');
const { validateInput } = require('../lib/validate');

function calculate(req, res) {
    const isApi = req.originalUrl.startsWith('/api/');

    const input = {
        totalSessions: req.query.totalSessions,
        attendedSessions: req.query.attendedSessions,
        excusedAbsences: req.query.excusedAbsences
    };

    const hasInput = Object.values(input).some(
        value => value !== undefined
    );

    if (!hasInput && !isApi) {
        return res.render('calculator', {
            title: 'Attendance Calculator',
            values: {},
            errors: {},
            result: null
        });
    }

    const validation = validateInput(input);

    if (!validation.ok) {
        const error = new Error('Invalid calculator input');

        error.status = 400;
        error.code = 'ValidationError';
        error.errors = validation.errors;
        error.calculatorValues = input;

        throw error;
    }

    const result = calculateAttendance(validation.values);

    if (isApi) {
        return res.json(result);
    }

    return res.render('calculator', {
        title: 'Attendance Calculator',
        values: validation.values,
        errors: {},
        result
    });
}

module.exports = { calculate };