const auth = (req, res, next) => {
    if (!req.session.user) {
        return res.redirect('/admin/users/login');
    }

    next();
};

module.exports = {
    auth,
};