const repository = require('../models/clubs.repository');
const { randomUUID } = require('node:crypto');

const categories = [
    'Technology',
    'Sports',
    'Academic',
    'Arts',
    'Social'
];

function domainError(code, message) {
    const error = new Error(message);
    error.code = code;
    return error;
}

async function findAll(query = {}) {
    const {
        q = '',
        category = '',
        sort = 'name',
        order = 'asc'
    } = query;

    const allowedSortFields = ['name', 'maxMembers'];

    if (typeof q !== 'string') {
        throw domainError('ValidationError', 'Invalid search value');
    }

    if (!allowedSortFields.includes(sort)) {
        throw domainError('ValidationError', 'Invalid sort field');
    }

    if (!['asc', 'desc'].includes(order)) {
        throw domainError('ValidationError', 'Invalid sort order');
    }

    if (category !== '' && !categories.includes(category)) {
        throw domainError('ValidationError', 'Invalid category');
    }

    let clubs = await repository.findAll();

    if (q.trim()) {
        const search = q.trim().toLowerCase();

        clubs = clubs.filter(club =>
            [club.name, club.description, club.room, club.meetingDay, club.category]
                .some(value => value.toLowerCase().includes(search))
        );
    }

    if (category) {
        clubs = clubs.filter(club =>
            club.category === category
        );
    }

    clubs.sort((a, b) => {
        let result;

        if (sort === 'maxMembers') {
            result = a.maxMembers - b.maxMembers;
        } else {
            result = a.name.localeCompare(b.name);
        }

        return order === 'asc' ? result : -result;
    });

    return clubs;
}

async function findById(id) {
    const club = await repository.findById(id);

    if (!club) {
        throw domainError('NotFound', 'Club not found');
    }

    return club;
}

async function checkUniqueName(name, excludeId = null) {
    const clubs = await repository.findAll();

    const duplicate = clubs.some(club =>
        club.name.trim().toLowerCase() === name.trim().toLowerCase()
        && club.id !== excludeId
    );

    if (duplicate) {
        throw domainError(
            'Conflict',
            'A club with this name already exists'
        );
    }
}

async function create(input) {
    await checkUniqueName(input.name);

    const now = new Date().toISOString();

    const club = {
        id: randomUUID(),
        name: input.name.trim(),
        category: input.category,
        description: input.description,
        meetingDay: input.meetingDay,
        room: input.room,
        maxMembers: Number(input.maxMembers),
        createdAt: now,
        updatedAt: now
    };

    return repository.create(club);
}

async function update(id, input) {
    const existing = await findById(id);

    await checkUniqueName(input.name, id);

    const updatedClub = {
        ...existing,
        name: input.name.trim(),
        category: input.category,
        description: input.description,
        meetingDay: input.meetingDay,
        room: input.room,
        maxMembers: Number(input.maxMembers),
        updatedAt: new Date().toISOString()
    };

    const result = await repository.update(id, updatedClub);

    if (!result) {
        throw domainError('NotFound', 'Club not found');
    }

    return result;
}

async function remove(id) {
    const removed = await repository.remove(id);

    if (!removed) {
        throw domainError('NotFound', 'Club not found');
    }

    return removed;
}

module.exports = {
    categories,
    findAll,
    findById,
    create,
    update,
    remove
};