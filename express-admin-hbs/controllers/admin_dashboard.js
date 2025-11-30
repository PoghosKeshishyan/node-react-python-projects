const admin_dashboard = (req, res) => {
    const user = req.session.user;

    res.render('index', { 
        title: 'Home', 
        user, 
        styles: '<link rel="stylesheet" href="/stylesheets/home.css">', 
    });
};

module.exports = {
    admin_dashboard,
};