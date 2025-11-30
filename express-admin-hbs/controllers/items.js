const { prisma } = require('../prisma/prisma-client');
const CURRENT_ROUTE = 'items';

const list_page = async (req, res) => {
    const user = req.session.user;
    
    const items = await prisma.item.findMany({
        orderBy: {
            createdAt: 'asc',
        },
    });

    res.render('items', { data: items, user, title: 'Items', active: CURRENT_ROUTE });
};

const create_page = (req, res) => {
    const user = req.session.user;
    res.render('items/create', { error: null, user, title: 'Create Item', active: CURRENT_ROUTE });
};

const add = async (req, res) => {
    const user = req.session.user;
    const data = req.body;

    if (!data.title || !data.description) {
        return res.render('items/create', {
            error: 'All fields are required',
            title: 'Create Item',
            active: CURRENT_ROUTE,
            user,
            data,
        });
    }

    await prisma.item.create({
        data: {
            ...data,
            authorId: user.id,
        }
    });

    res.redirect('/admin/items');
};

const edit_page = async (req, res) => {
    const user = req.session.user;
    const id = req.params.id;

    const item = await prisma.item.findUnique({
        where: {
            id,
        },
    });

    if (!item) {
        return res.redirect('/admin/items');
    }

    res.render('items/update', { data: item, error: null, user, title: 'Edit Item', active: CURRENT_ROUTE });
};

const edit = async (req, res) => {
    const user = req.session.user;
    const id = req.params.id;
    const data = req.body;

    const item = await prisma.item.findUnique({
        where: { 
            id,
        },
    });

    if (!item) {
        return res.redirect('/admin/items');
    }

    if (!data.title || !data.description) {
        return res.render('items/update', {
            error: 'All fields are required', 
            title: 'Edit Item', 
            active: CURRENT_ROUTE,
            data,
            user,
        });
    }

    await prisma.item.update({
        where: { 
            id,
        },
        data,
    });

    res.redirect('/admin/items');
};

const remove = async (req, res) => {
    const id = req.params.id;

    await prisma.item.delete({
        where: { 
            id,
        },
    });

    res.redirect('/admin/items');
};

module.exports = {
    list_page,
    create_page,
    add,
    edit_page,
    edit,
    remove,
};