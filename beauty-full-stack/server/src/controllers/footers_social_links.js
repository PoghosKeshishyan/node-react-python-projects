const { prisma } = require('../../prisma/prisma-client');

const list_page = async (req, res) => {
    const user = req.session.user;
    const footer_social_links = await prisma.footer_social_link.findMany();
    res.render('footers_social_links/footers_social_links', { 
        footer_social_links, user, title: 'Footers Social Links', layout: 'base', 
    });
};

const create_page = (req, res) => {
    const user = req.session.user;
    res.render('footers_social_links/create_footers_social_link', { 
        error: null, user, title: 'Create Footer Social Link', layout: 'base',
    });
};

const add = async (req, res) => {
    const user = req.session.user;
    const data = req.body;

    if (!data.image || !data.url) {
        return res.render('footers_social_links/create_footers_social_link', {
            error: 'All fields are required', user, title: 'Create Footer Social Link', layout: 'base',
        });
    }

    await prisma.footer_social_link.create({
        data,
    });

    res.redirect('/footers_social_links');
};

const edit_page = async (req, res) => {
    const user = req.session.user;
    const id = req.params.id;

    const link = await prisma.footer_social_link.findUnique({
        where: {
            id,
        },
    });

    if (!link) {
        return res.redirect('/footers_social_links');
    }

    res.render('footers_social_links/update_footers_social_link', { 
        link, error: null, user, title: 'Edit Footer Social Link', layout: 'base', 
    });
};

const edit = async (req, res) => {
    const user = req.session.user;
    const id = req.params.id;
    const data = req.body;

    const link = await prisma.footer_social_link.findUnique({ 
        where: { 
            id,
        },
    });

    if (!link) {
        return res.redirect('/footers_social_links');
    }

    if (!data.image || !data.url) {
        return res.render('footers_social_links/update_footers_social_link', {
            error: 'All fields are required', link, user, title: 'Edit Footer Social Link', layout: 'base',
        });
    }

    await prisma.footer_social_link.update({
        where: { 
            id,
        },
        data,
    });

    res.redirect('/footers_social_links');
};

const remove = async (req, res) => {
    const id = req.params.id;

    await prisma.footer_social_link.delete({
        where: { 
            id,
        },
    });

    res.redirect('/footers_social_links');
};

module.exports = {
    list_page,
    create_page,
    add,
    edit_page,
    edit,
    remove,
};