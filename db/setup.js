const fs = require('fs');
const path = require('path');
const pool = require('./pool');

async function setup() {
    try {
        const schema = fs.readFileSync(
            path.join(__dirname, 'schema.sql'), 'utf8'
        );

        const seed = fs.readFileSync(
            path.join(__dirname, 'seed.sql'), 'utf8'
        );

        await pool.query(schema);
        console.log('Database schema created successfully.');

        await pool.query(seed);
        console.log('Seed data inserted successfully.');

        console.log('Database setup completed.');
    } catch (error) {
        console.error('Database setup failed:', error.message);
        process.exitCode = 1;
    } finally {
        await pool.end();
    }
}

setup();