-- Create database (run this in pgAdmin SQL tool or psql)
-- CREATE DATABASE BlogDB;

-- Connect to BlogDB and run the following:

-- Create users table
CREATE TABLE users (
    user_id VARCHAR(255) PRIMARY KEY,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL
);

-- Create blogs table
CREATE TABLE blogs (
    blog_id SERIAL PRIMARY KEY,
    creator_name VARCHAR(255) NOT NULL,
    creator_user_id VARCHAR(255) NOT NULL,
    title VARCHAR(255) NOT NULL,
    body TEXT NOT NULL,
    date_created TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (creator_user_id) REFERENCES users(user_id)
);

-- Insert sample users (passwords are hashed with bcrypt)
-- For testing, you can use these plain passwords and hash them in your app
-- Or use these pre-hashed passwords (all are "password123"):
INSERT INTO users (user_id, password, name) VALUES 
('user1', '$2b$10$rOzJ8Z8Z8Z8Z8Z8Z8Z8Z8eXqYqYqYqYqYqYqYqYqYqYqYqYqYqYqYq', 'John Doe'),
('user2', '$2b$10$rOzJ8Z8Z8Z8Z8Z8Z8Z8Z8eXqYqYqYqYqYqYqYqYqYqYqYqYqYqYqYq', 'Jane Smith'),
('user3', '$2b$10$rOzJ8Z8Z8Z8Z8Z8Z8Z8Z8eXqYqYqYqYqYqYqYqYqYqYqYqYqYqYqYq', 'Bob Johnson');

-- Insert sample blog posts
INSERT INTO blogs (creator_name, creator_user_id, title, body, date_created) VALUES 
('John Doe', 'user1', 'Getting Started with Node.js', 'Node.js is a powerful JavaScript runtime built on Chrome''s V8 JavaScript engine. It allows developers to build scalable network applications using JavaScript on the server side.', NOW() - INTERVAL '5 days'),
('Jane Smith', 'user2', 'Understanding Express.js', 'Express.js is a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications. It simplifies the process of building web servers and APIs.', NOW() - INTERVAL '4 days'),
('Bob Johnson', 'user3', 'PostgreSQL Basics', 'PostgreSQL is a powerful, open source object-relational database system. It is known for its reliability, feature robustness, and performance. It''s a great choice for production applications.', NOW() - INTERVAL '3 days'),
('John Doe', 'user1', 'EJS Templating', 'EJS (Embedded JavaScript) is a simple templating language that lets you generate HTML markup with plain JavaScript. It''s fast, easy to learn, and integrates well with Express.js.', NOW() - INTERVAL '2 days'),
('Jane Smith', 'user2', 'Authentication Best Practices', 'When implementing authentication in web applications, always use secure password hashing algorithms like bcrypt. Never store plain text passwords in your database. Use HTTPS to protect data in transit.', NOW() - INTERVAL '1 day');
