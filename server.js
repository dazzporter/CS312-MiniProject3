const express = require('express');
const session = require('express-session');
const bcrypt = require('bcrypt');
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 3002;

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

app.use(session({
    secret: 'your-secret-key',
    resave: false,
    saveUninitialized: false,
}));

// Middleware to check if user is authenticated
const requireAuth = (req, res, next) => {
    if (req.session.userId) {
        next();
    } else {
        res.redirect('/signin');
    }
};

// Routes
app.get('/', requireAuth, async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM blogs ORDER BY date_created DESC');
        res.render('index', { 
            blogs: result.rows, 
            user: req.session,
            error: null
        });
    } catch (error) {
        console.error(error);
        res.render('index', { 
            blogs: [], 
            user: req.session,
            error: 'Failed to load blogs'
        });
    }
});

app.get('/signup', (req, res) => {
    res.render('signup', { error: null });
});

app.post('/signup', async (req, res) => {
    const { user_id, password, name } = req.body;
    
    try {
        const existingUser = await pool.query('SELECT * FROM users WHERE user_id = $1', [user_id]);
        
        if (existingUser.rows.length > 0) {
            res.render('signup', { error: 'User ID already taken. Please choose another.' });
        } else {
            const hashedPassword = await bcrypt.hash(password, 10);
            await pool.query(
                'INSERT INTO users (user_id, password, name) VALUES ($1, $2, $3)',
                [user_id, hashedPassword, name]
            );
            res.redirect('/signin');
        }
    } catch (error) {
        console.error(error);
        res.render('signup', { error: 'An error occurred. Please try again.' });
    }
});

app.get('/signin', (req, res) => {
    res.render('signin', { error: null });
});

app.post('/signin', async (req, res) => {
    const { user_id, password } = req.body;
    
    try {
        const result = await pool.query('SELECT * FROM users WHERE user_id = $1', [user_id]);
        
        if (result.rows.length === 0) {
            res.render('signin', { error: 'Invalid user ID or password.' });
        } else {
            const user = result.rows[0];
            const match = await bcrypt.compare(password, user.password);
            
            if (match) {
                req.session.userId = user.user_id;
                req.session.userName = user.name;
                res.redirect('/');
            } else {
                res.render('signin', { error: 'Invalid user ID or password.' });
            }
        }
    } catch (error) {
        console.error(error);
        res.render('signin', { error: 'An error occurred. Please try again.' });
    }
});

app.get('/signout', (req, res) => {
    req.session.destroy();
    res.redirect('/signin');
});

app.post('/create', requireAuth, async (req, res) => {
    const { title, body } = req.body;
    const creator_name = req.session.userName;
    const creator_user_id = req.session.userId;
    
    try {
        await pool.query(
            'INSERT INTO blogs (creator_name, creator_user_id, title, body, date_created) VALUES ($1, $2, $3, $4, NOW())',
            [creator_name, creator_user_id, title, body]
        );
        res.redirect('/');
    } catch (error) {
        console.error(error);
        res.redirect('/?error=Failed to create blog');
    }
});

app.get('/edit/:id', requireAuth, async (req, res) => {
    const blogId = req.params.id;
    
    try {
        const result = await pool.query('SELECT * FROM blogs WHERE blog_id = $1', [blogId]);
        const blog = result.rows[0];
        
        if (blog.creator_user_id !== req.session.userId) {
            return res.redirect('/?error=You can only edit your own posts');
        }
        
        res.render('edit', { blog, user: req.session });
    } catch (error) {
        console.error(error);
        res.redirect('/?error=Failed to load blog');
    }
});

app.post('/edit/:id', requireAuth, async (req, res) => {
    const blogId = req.params.id;
    const { title, body } = req.body;
    
    try {
        const result = await pool.query('SELECT creator_user_id FROM blogs WHERE blog_id = $1', [blogId]);
        const blog = result.rows[0];
        
        if (blog.creator_user_id !== req.session.userId) {
            return res.redirect('/?error=You can only edit your own posts');
        }
        
        await pool.query(
            'UPDATE blogs SET title = $1, body = $2 WHERE blog_id = $3',
            [title, body, blogId]
        );
        res.redirect('/');
    } catch (error) {
        console.error(error);
        res.redirect('/?error=Failed to update blog');
    }
});

app.post('/delete/:id', requireAuth, async (req, res) => {
    const blogId = req.params.id;
    
    try {
        const result = await pool.query('SELECT creator_user_id FROM blogs WHERE blog_id = $1', [blogId]);
        const blog = result.rows[0];
        
        if (blog.creator_user_id !== req.session.userId) {
            return res.redirect('/?error=You can only delete your own posts');
        }
        
        await pool.query('DELETE FROM blogs WHERE blog_id = $1', [blogId]);
        res.redirect('/');
    } catch (error) {
        console.error(error);
        res.redirect('/?error=Failed to delete blog');
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
