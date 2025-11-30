const { prisma } = require('../../prisma/prisma-client');

const list_page = async (req, res) => {
    const user = req.session.user;
    const footers_feedback = await prisma.footer_feedback.findMany();
    res.render('footers_feedback/footers_feedback', {
        footers_feedback, user, title: 'Footers Feedback', layout: 'base',
    });
};

const create_page = (req, res) => {
    const user = req.session.user;
    res.render('footers_feedback/create_footers_feedback', {
        error: null, user, title: 'Create Footer Feedback', layout: 'base',
    });
};

const add = async (req, res) => {
    const user = req.session.user;
    const data = req.body;

    if (!data.address || !data.phone|| !data.btn_text) {
        return res.render('footers_feedback/create_footers_feedback', {
            error: 'All fields are required', user, title: 'Create Footer Feedback', layout: 'base',
        });
    }

    await prisma.footer_feedback.create({
        data,
    });

    res.redirect('/footers_feedback');
};

const edit_page = async (req, res) => {
    const user = req.session.user;
    const id = req.params.id;

    const feedback = await prisma.footer_feedback.findUnique({
        where: {
            id,
        },
    });

    if (!feedback) {
        return res.redirect('/footers_feedback');
    }

    res.render('footers_feedback/update_footers_feedback', {
        feedback, error: null, user, title: 'Edit Footer Feedback', layout: 'base',
    });
};

const edit = async (req, res) => {
    const user = req.session.user;
    const id = req.params.id;
    const data = req.body;

    const feedback = await prisma.footer_feedback.findUnique({
        where: {
            id,
        },
    });

    if (!feedback) {
        return res.redirect('/footers_feedback');
    }

    if (!data.address || !data.phone || !data.btn_text) {
        return res.render('footers_feedback/update_footers_feedback', {
            error: 'All fields are required', feedback, user, title: 'Edit Footer Feedback', layout: 'base',
        });
    }

    await prisma.footer_feedback.update({
        where: {
            id,
        },
        data,
    });

    res.redirect('/footers_feedback');
};

const remove = async (req, res) => {
    const id = req.params.id;

    await prisma.footer_feedback.delete({ 
        where: { 
            id,
        },
    });

    res.redirect('/footers_feedback');
};

module.exports = {
    list_page,
    create_page,
    add,
    edit_page,
    edit,
    remove,
};