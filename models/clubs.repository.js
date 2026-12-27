const pool = require('../db/pool');

const columns = `
    id,
    name,
    category,
    description,
    meeting_day AS "meetingDay",
    room,
    max_members AS "maxMembers",
    current_members AS "currentMembers",
    created_at AS "createdAt",
    updated_at AS "updatedAt"
`;

async function findAll() {
    const result = await pool.query(
        `SELECT ${columns} FROM clubs ORDER BY name`
    );

    return result.rows;
}

async function findById(id) {
    const result = await pool.query(
        `SELECT ${columns} FROM clubs WHERE id = $1`,
        [id]
    );

    return result.rows[0] || null;
}

async function create(club) {
    const result = await pool.query(
        `INSERT INTO clubs (
            id, name, category, description,
            meeting_day, room, max_members
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING ${columns}`,
        [
            club.id,
            club.name,
            club.category,
            club.description,
            club.meetingDay,
            club.room,
            club.maxMembers
        ]
    );

    return result.rows[0];
}

async function update(id, club) {
    const result = await pool.query(
        `UPDATE clubs
        SET name = $1,
            category = $2,
            description = $3,
            meeting_day = $4,
            room = $5,
            max_members = $6,
            updated_at = now()
        WHERE id = $7
        RETURNING ${columns}`,
        [
            club.name,
            club.category,
            club.description,
            club.meetingDay,
            club.room,
            club.maxMembers,
            id
        ]
    );

    return result.rows[0] || null;
}

async function remove(id) {
    const result = await pool.query(
        'DELETE FROM clubs WHERE id = $1',
        [id]
    );

    return result.rowCount > 0;
}

module.exports = {
    findAll,
    findById,
    create,
    update,
    remove
};