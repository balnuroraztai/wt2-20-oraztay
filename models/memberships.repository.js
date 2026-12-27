const pool = require('../db/pool');

async function joinClub(studentId, clubId) {
    const client = await pool.connect();

    try {
        await client.query('BEGIN');

        const clubResult = await client.query(
            `SELECT id, current_members, max_members
             FROM clubs
             WHERE id = $1
             FOR UPDATE`,
            [clubId]
        );

        if (clubResult.rowCount === 0) {
            const error = new Error('Club not found');
            error.status = 404;
            throw error;
        }

        const club = clubResult.rows[0];

        if (club.current_members >= club.max_members) {
            const error = new Error('Club is full');
            error.status = 409;
            throw error;
        }

        const membership = await client.query(
            `INSERT INTO memberships (student_id, club_id)
             VALUES ($1, $2)
             RETURNING *`,
            [studentId, clubId]
        );

        await client.query(
            `UPDATE clubs
             SET current_members = current_members + 1,
                 updated_at = now()
             WHERE id = $1`,
            [clubId]
        );

        await client.query('COMMIT');

        return membership.rows[0];

    } catch (error) {
        await client.query('ROLLBACK');
        throw error;

    } finally {
        client.release();
    }
}

module.exports = {
    joinClub
};