const bcrypt = require('bcrypt');
const pool = require('./db');

async function setupDatabase() {
    try {
        console.log('Setting up database...');

        // Create tables if they don't exist
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
                user_id VARCHAR(255) PRIMARY KEY,
                password VARCHAR(255) NOT NULL,
                name VARCHAR(255) NOT NULL
            )
        `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS blogs (
                blog_id SERIAL PRIMARY KEY,
                creator_name VARCHAR(255) NOT NULL,
                creator_user_id VARCHAR(255) NOT NULL,
                title VARCHAR(255) NOT NULL,
                body TEXT NOT NULL,
                date_created TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (creator_user_id) REFERENCES users(user_id)
            )
        `);

        // Insert sample users with hashed passwords
        const password = 'password123';
        const hashedPassword = await bcrypt.hash(password, 10);

        await pool.query('DELETE FROM users');
        await pool.query('DELETE FROM blogs');

        await pool.query(
            'INSERT INTO users (user_id, password, name) VALUES ($1, $2, $3)',
            ['user1', hashedPassword, 'John Doe']
        );
        await pool.query(
            'INSERT INTO users (user_id, password, name) VALUES ($1, $2, $3)',
            ['user2', hashedPassword, 'Jane Smith']
        );
        await pool.query(
            'INSERT INTO users (user_id, password, name) VALUES ($1, $2, $3)',
            ['user3', hashedPassword, 'Bob Johnson']
        );

        console.log('Users inserted successfully');

        // Insert sample blog posts
        await pool.query(
            `INSERT INTO blogs (creator_name, creator_user_id, title, body, date_created) 
             VALUES ($1, $2, $3, $4, NOW() - INTERVAL '5 days')`,
            ['John Doe', 'user1', 'Getting Started with Node.js', 'Node.js is a powerful JavaScript runtime built on Chrome\'s V8 JavaScript engine. It allows developers to build scalable network applications using JavaScript on the server side.']
        );

        await pool.query(
            `INSERT INTO blogs (creator_name, creator_user_id, title, body, date_created) 
             VALUES ($1, $2, $3, $4, NOW() - INTERVAL '4 days')`,
            ['Jane Smith', 'user2', 'Understanding Express.js', 'Express.js is a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications. It simplifies the process of building web servers and APIs.']
        );

        await pool.query(
            `INSERT INTO blogs (creator_name, creator_user_id, title, body, date_created) 
             VALUES ($1, $2, $3, $4, NOW() - INTERVAL '3 days')`,
            ['Bob Johnson', 'user3', 'PostgreSQL Basics', 'PostgreSQL is a powerful, open source object-relational database system. It is known for its reliability, feature robustness, and performance. It\'s a great choice for production applications.']
        );

        await pool.query(
            `INSERT INTO blogs (creator_name, creator_user_id, title, body, date_created) 
             VALUES ($1, $2, $3, $4, NOW() - INTERVAL '2 days')`,
            ['John Doe', 'user1', 'EJS Templating', 'EJS (Embedded JavaScript) is a simple templating language that lets you generate HTML markup with plain JavaScript. It\'s fast, easy to learn, and integrates well with Express.js.']
        );

        await pool.query(
            `INSERT INTO blogs (creator_name, creator_user_id, title, body, date_created) 
             VALUES ($1, $2, $3, $4, NOW() - INTERVAL '1 day')`,
            ['Jane Smith', 'user2', 'Authentication Best Practices', 'When implementing authentication in web applications, always use secure password hashing algorithms like bcrypt. Never store plain text passwords in your database. Use HTTPS to protect data in transit.']
        );

        console.log('Blog posts inserted successfully');
        console.log('Database setup complete!');
        console.log('Sample users (password: password123):');
        console.log('  - user1 (John Doe)');
        console.log('  - user2 (Jane Smith)');
        console.log('  - user3 (Bob Johnson)');

        process.exit(0);
    } catch (error) {
        console.error('Error setting up database:', error);
        process.exit(1);
    }
}

setupDatabase();
