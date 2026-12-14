function validateInput(input) {
    const errors = {};
    const values = {};

    const fields = [
        "totalSessions",
        "attendedSessions",
        "excusedAbsences"
    ];

    for (const field of fields) {
        const raw = input[field];

        if (raw === undefined || raw === null ||
            String(raw).trim() === "") {
            errors[field] = "This field is required";
            continue;
        }

        const value = Number(raw);

        if (!Number.isSafeInteger(value) || value < 0) {
            errors[field] = "Enter a non-negative integer";
            continue;
        }

        values[field] = value;
    }

    if (values.totalSessions === 0) {
        errors.totalSessions = "Total sessions must be at least 1";
    }

    if (values.attendedSessions > values.totalSessions) {
        errors.attendedSessions =
            "Attended sessions cannot exceed total sessions";
    }

    if (values.excusedAbsences > values.totalSessions) {
        errors.excusedAbsences =
            "Excused absences cannot exceed total sessions";
    }

    if (!errors.excusedAbsences &&
        !errors.attendedSessions &&
        values.attendedSessions + values.excusedAbsences >
        values.totalSessions) {
        errors.excusedAbsences =
            "Attended sessions and excused absences cannot exceed total sessions";
    }

    return {
        ok: Object.keys(errors).length === 0,
        values,
        errors
    };
}

module.exports = { validateInput };