const test = require("node:test");
const assert = require("node:assert/strict");
const { calculateAttendance } = require("../lib/calculator");

test("Typical eligible attendance", () => {
    const result = calculateAttendance({
        totalSessions: 20,
        attendedSessions: 18,
        excusedAbsences: 0
    });

    assert.equal(result.attendancePercentage, 90);
    assert.equal(result.category, "eligible");
    assert.equal(result.remainingMisses, 5);
});

test("Attendance with excused absences", () => {
    const result = calculateAttendance({
        totalSessions: 20,
        attendedSessions: 14,
        excusedAbsences: 2
    });

    assert.equal(result.attendancePercentage, 80);
    assert.equal(result.category, "eligible");
    assert.equal(result.remainingMisses, 2);
});

test("Boundary at exactly 70 percent", () => {
    const result = calculateAttendance({
        totalSessions: 20,
        attendedSessions: 14,
        excusedAbsences: 0
    });

    assert.equal(result.attendancePercentage, 70);
    assert.equal(result.category, "at risk");
    assert.equal(result.remainingMisses, 0);
});

test("Boundary at exactly 75 percent", () => {
    const result = calculateAttendance({
        totalSessions: 20,
        attendedSessions: 15,
        excusedAbsences: 0
    });

    assert.equal(result.attendancePercentage, 75);
    assert.equal(result.category, "eligible");
    assert.equal(result.remainingMisses, 1);
});

test("Attendance below 70 percent", () => {
    const result = calculateAttendance({
        totalSessions: 20,
        attendedSessions: 13,
        excusedAbsences: 0
    });

    assert.equal(result.attendancePercentage, 65);
    assert.equal(result.category, "not eligible");
    assert.equal(result.remainingMisses, 0);
});

test("Perfect attendance", () => {
    const result = calculateAttendance({
        totalSessions: 20,
        attendedSessions: 20,
        excusedAbsences: 0
    });

    assert.equal(result.attendancePercentage, 100);
    assert.equal(result.category, "eligible");
    assert.equal(result.remainingMisses, 8);
});