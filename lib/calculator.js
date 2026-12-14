function calculateAttendance(input) {
    const {
        totalSessions,
        attendedSessions,
        excusedAbsences
    } = input;

    const effectiveAttendance =
        attendedSessions + excusedAbsences;

    const attendancePercentage =
        (effectiveAttendance / totalSessions) * 100;

    let category;

    if (attendancePercentage >= 75) {
        category = "eligible";
    } else if (attendancePercentage >= 70) {
        category = "at risk";
    } else {
        category = "not eligible";
    }

    const remainingMisses = Math.max(
        0,
        Math.floor(
            (effectiveAttendance * 10 - totalSessions * 7) / 7
        )
    );

    return {
        attendancePercentage: Number(
            attendancePercentage.toFixed(2)
        ),
        category,
        remainingMisses
    };
}

module.exports = { calculateAttendance };