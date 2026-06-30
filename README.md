# Blog Web Application with PostgreSQL

A full-featured blog application with user authentication, CRUD operations, and PostgreSQL database persistence.

## Features

- User authentication (signup/signin) with bcrypt password hashing
- Create, read, update, delete blog posts
- Users can only edit/delete their own posts
- Persistent data storage with PostgreSQL
- Session-based authentication
- Responsive design

## Technologies Used

- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **EJS** - Templating engine
- **PostgreSQL** - Relational database
- **pg** - PostgreSQL client for Node.js
- **bcrypt** - Password hashing
- **express-session** - Session management

## Prerequisites

1. **Node.js** installed (v14 or higher)
2. **PostgreSQL** installed and running
3. **pgAdmin** (optional, for database management)

## Setup Instructions

### 1. Install Dependencies

```bash
cd P3
npm install
```

### 2. Create PostgreSQL Database

Using pgAdmin or psql:

```sql
CREATE DATABASE BlogDB;
```

### 3. Create Tables

Run the SQL commands in `setup.sql` using pgAdmin or psql:

```bash
psql -U postgres -d BlogDB -f setup.sql
```

Or run the Node.js setup script (recommended):

```bash
node setup-db.js
```

### 4. Configure Database Connection

Edit `db.js` and update the PostgreSQL connection details:

```javascript
const pool = new Pool({
    user: 'postgres',        // Your PostgreSQL username
    host: 'localhost',
    database: 'BlogDB',
    password: 'your_password', // Your PostgreSQL password
    port: 5432,
});
```

### 5. Start the Server

```bash
npm start
```

The application will be available at `http://localhost:3002`

## Usage

### Sample Users

After running the setup script, you can use these accounts to sign in:

- **User ID:** `user1` | **Password:** `password123` | **Name:** John Doe
- **User ID:** `user2` | **Password:** `password123` | **Name:** Jane Smith
- **User ID:** `user3` | **Password:** `password123` | **Name:** Bob Johnson

### Creating a New Account

1. Go to `/signup`
2. Enter a unique user ID, name, and password
3. Click "Sign Up"
4. You'll be redirected to the sign-in page

### Signing In

1. Go to `/signin`
2. Enter your user ID and password
3. Click "Sign In"
4. You'll be redirected to the blog feed

### Creating a Blog Post

1. After signing in, you'll see the "Create New Post" form
2. Enter a title and content
3. Click "Create Post"
4. The post will be saved to the database and displayed in the feed

### Editing a Post

1. Only posts you created will have an "Edit" button
2. Click "Edit" on your post
3. Modify the title and/or content
4. Click "Update Post"
5. Changes are saved to the database

### Deleting a Post

1. Only posts you created will have a "Delete" button
2. Click "Delete" on your post
3. The post is permanently removed from the database

## Database Schema

### users table

| Column | Type | Description |
|--------|------|-------------|
| user_id | VARCHAR(255) PRIMARY KEY | Unique user identifier |
| password | VARCHAR(255) | Hashed password (bcrypt) |
| name | VARCHAR(255) | User's display name |

### blogs table

| Column | Type | Description |
|--------|------|-------------|
| blog_id | SERIAL PRIMARY KEY | Auto-incrementing blog ID |
| creator_name | VARCHAR(255) | Name of the post creator |
| creator_user_id | VARCHAR(255) FOREIGN KEY | User ID of the creator |
| title | VARCHAR(255) | Blog post title |
| body | TEXT | Blog post content |
| date_created | TIMESTAMP | Creation timestamp |

## Project Structure

```
P3/
├── public/
│   └── css/
│       └── style.css      # Application styling
├── views/
│   ├── index.ejs         # Blog feed page
│   ├── signup.ejs        # User signup page
│   ├── signin.ejs        # User signin page
│   └── edit.ejs          # Edit blog post page
├── server.js             # Express server and routes
├── db.js                 # PostgreSQL connection pool
├── setup-db.js           # Database setup script
├── setup.sql             # SQL setup commands
├── package.json          # Dependencies
└── README.md             # This file
```

## Routes

| Route | Method | Description | Auth Required |
|-------|--------|-------------|---------------|
| `/` | GET | Display blog feed | Yes |
| `/signup` | GET | Display signup form | No |
| `/signup` | POST | Create new user | No |
| `/signin` | GET | Display signin form | No |
| `/signin` | POST | Authenticate user | No |
| `/signout` | GET | Sign out user | No |
| `/create` | POST | Create new blog post | Yes |
| `/edit/:id` | GET | Display edit form | Yes |
| `/edit/:id` | POST | Update blog post | Yes |
| `/delete/:id` | POST | Delete blog post | Yes |

## Security Features

- Passwords are hashed using bcrypt before storage
- Session-based authentication
- Users can only edit/delete their own posts
- SQL injection prevention using parameterized queries

## Troubleshooting

### Connection Refused Error

Make sure PostgreSQL is running:
```bash
# Windows
net start postgresql-x64-14

# Or check your PostgreSQL service name
```

### Database Doesn't Exist

Create the database using pgAdmin or:
```bash
psql -U postgres -c "CREATE DATABASE BlogDB;"
```

### Port Already in Use

Change the port in `server.js`:
```javascript
const PORT = process.env.PORT || 3003; // Change to available port
```
