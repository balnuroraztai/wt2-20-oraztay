const fs = require('node:fs/promises');
const path = require('node:path');

const filePath = path.join(__dirname, '../data/clubs.json');

async function findAll() {
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
}

async function findById(id) {
    const clubs = await findAll();
    return clubs.find(club => club.id === id);
}

async function saveAll(clubs) {
    await fs.writeFile(
        filePath,
        JSON.stringify(clubs, null, 4),
        'utf8'
    );
}

async function create(club) {
    const clubs = await findAll();
    clubs.push(club);
    await saveAll(clubs);
    return club;
}

async function update(id, updatedClub) {
    const clubs = await findAll();

    const index = clubs.findIndex(club => club.id === id);

    if (index === -1) {
        return null;
    }

    clubs[index] = updatedClub;
    await saveAll(clubs);

    return clubs[index];
}

async function remove(id) {
    const clubs = await findAll();

    const filtered = clubs.filter(club => club.id !== id);

    if (filtered.length === clubs.length) {
        return false;
    }

    await saveAll(filtered);
    return true;
}

module.exports = {
    findAll,
    findById,
    create,
    update,
    remove
};