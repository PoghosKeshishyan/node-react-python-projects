const { prisma } = require('../prisma/prisma-client');
const bcrypt = require('bcrypt');
const CURRENT_ROUTE = 'users';

const register_get = (req, res) => {
    const user = req.session.user;

    res.render('users/register', {
        error: null,
        title: 'Register',
        user,
        active: CURRENT_ROUTE,
        styles: '<link rel="stylesheet" href="/stylesheets/users.css">',
    });
};

const register_post = async (req, res) => {
    const user = req.session.user;
    const { username, password } = req.body;

    if (!username || !password) {
        return res.render('users/register', {
            error: 'Please fill in all fields',
            title: 'Register',
            user,
            username: username || '',
            password: password || '',
            styles: '<link rel="stylesheet" href="/stylesheets/users.css">',
        });
    }

    const existingUser = await prisma.user.findUnique({
        where: {
            username,
        },
    });

    if (existingUser) {
        return res.render('users/register', {
            error: 'Username already exists',
            title: 'Register',
            user,
            username: username || '',
            password: password || '',
            styles: '<link rel="stylesheet" href="/stylesheets/users.css">',
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const new_user = await prisma.user.create({
        data: {
            username,
            password: hashedPassword,
        },
    });

    req.session.user = new_user;
    res.redirect('/');
};

const login_get = (req, res) => {
    const user = req.session.user;

    res.render('users/login', {
        error: null,
        title: 'Login',
        user,
        active: CURRENT_ROUTE,
        styles: '<link rel="stylesheet" href="/stylesheets/users.css">',
    });
};

const login_post = async (req, res) => {
    const user = req.session.user;
    const { username, password } = req.body;

    if (!username || !password) {
        return res.render('users/login', {
            error: 'Please fill in all fields',
            title: 'Login',
            user,
            username: username || '',
            password: password || '',
            active: CURRENT_ROUTE,
            styles: '<link rel="stylesheet" href="/stylesheets/users.css">',
        });
    }

    const userFromDB = await prisma.user.findUnique({
        where: {
            username,
        },
    });

    if (!userFromDB || !(await bcrypt.compare(password, userFromDB.password))) {
        return res.render('users/login', {
            error: 'Invalid credentials',
            title: 'Login',
            user,
            username: username || '',
            password: password || '',
            styles: '<link rel="stylesheet" href="/stylesheets/users.css">',
        });
    }

    req.session.user = userFromDB;
    res.redirect('/');
};

const logout = (req, res) => {
    req.session.destroy();
    res.redirect('/users/login');
};

module.exports = {
    register_get,
    register_post,
    login_get,
    login_post,
    logout,
};