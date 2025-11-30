const { prisma } = require('../prisma/prisma-client');
const CURRENT_ROUTE = 'sliders';

const list_page = async (req, res) => {
    const user = req.session.user;

    const sliders = await prisma.slider.findMany({
        orderBy: {
            createdAt: 'asc',
        },
    });

    res.render('sliders', { data: sliders, user, title: 'Slider', active: CURRENT_ROUTE });
};

const create_page = (req, res) => {
    const user = req.session.user;
    res.render('sliders/create', { error: null, user, title: 'Create Slider', active: CURRENT_ROUTE });
};

const add = async (req, res) => {
    const user = req.session.user;
    const data = req.body;

    if (
        !data.image ||
        !data.title ||
        !data.description ||
        !data.btn_text ||
        !data.btn_url
    ) {
        return res.render('sliders/create', {
            error: 'All fields are required',
            title: 'Create Item',
            active: CURRENT_ROUTE,
            user,
            data,
        });
    }

    await prisma.slider.create({
        data: {
            ...data,
            authorId: user.id
        }
    });

    res.redirect('/admin/sliders');
};

const edit_page = async (req, res) => {
    const user = req.session.user;
    const id = req.params.id;

    const slider = await prisma.slider.findUnique({
        where: {
            id,
        },
    });

    if (!slider) {
        return res.redirect('/admin/sliders');
    }

    res.render('sliders/update', { data: slider, error: null, user, title: 'Edit Slider', active: CURRENT_ROUTE });
};

const edit = async (req, res) => {
    const user = req.session.user;
    const id = req.params.id;
    const data = req.body;

    const slider = await prisma.slider.findUnique({
        where: {
            id,
        },
    });

    if (!slider) {
        return res.redirect('/admin/sliders');
    }

    if (
        !data.image ||
        !data.title ||
        !data.description ||
        !data.btn_text ||
        !data.btn_url
    ) {
        return res.render('sliders/create', {
            error: 'All fields are required',
            title: 'Create Slider',
            active: CURRENT_ROUTE,
            user,
            data,
        });
    }

    await prisma.slider.update({
        where: {
            id,
        },
        data,
    });

    res.redirect('/admin/sliders');
};

const remove = async (req, res) => {
    const id = req.params.id;

    await prisma.slider.delete({
        where: {
            id,
        },
    });

    res.redirect('/admin/sliders');
};

module.exports = {
    list_page,
    create_page,
    add,
    edit_page,
    edit,
    remove,
};