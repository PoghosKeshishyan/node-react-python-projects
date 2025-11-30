const expressListEndpoints = require('express-list-endpoints');

const api_list = (req, res) => {
    const user = req.session.user;
    const endpoints = expressListEndpoints(req.app);

    const result = endpoints
        .filter(elem => elem.path.startsWith('/api/'))
        .map(elem => ({
            ...elem,
            path: `${req.baseFullUrl}${elem.path}`
        }));

    res.render('api_list', {
        title: 'API List',
        user,
        data: result,
        styles: '<link rel="stylesheet" href="/stylesheets/api-list.css">',
    });
};

module.exports = {
    api_list,
};