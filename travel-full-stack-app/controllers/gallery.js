const { prisma } = require("../prisma/prisma-client");

const all = async (req, res) => {
    const lang = req.query.lang || '';

    try {
        const galleries = await prisma.gallery.findMany(lang && {
            where: { lang },
        });

        res.status(200).json(galleries);
    } catch {
        res.status(400).json({ message: "Failed to retrieve galleries" });
    }
};

const gallery = async (req, res) => {
    const { id } = req.params;

    try {
        const galleryItem = await prisma.gallery.findUnique({ where: { id } });

        if (!galleryItem) {
            return res.status(404).json({ message: "Gallery item not found" });
        }

        res.status(200).json(galleryItem);
    } catch {
        res.status(400).json({ message: "Failed to retrieve gallery item" });
    }
};

const add = async (req, res) => {
    const data = req.body;

    if (!data.lang || !data.img_url || !data.title || !data.price) {
        return res.status(400).json({ message: "All required fields must be provided" });
    }

    try {
        const gallery = await prisma.gallery.create({
            data: { ...data, authorId: req.user.id },
        });

        res.status(201).json(gallery);
    } catch (error) {
        console.log(error);
        
        res.status(500).json({ message: "Failed to add gallery item" });
    }
};

const remove = async (req, res) => {
    const { id } = req.params;

    try {
        await prisma.gallery.delete({ where: { id } });
        res.status(200).json({ message: "Gallery item deleted successfully" });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: 'Gallery item not found' });
        }

        res.status(500).json({ message: "Failed to delete gallery item" });
    }
};

const edit = async (req, res) => {
    const { id } = req.params;
    const data = req.body;

    try {
        await prisma.gallery.update({ where: { id }, data });
        res.status(200).json({ message: "Gallery item updated successfully" });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: 'Gallery item not found' });
        }

        res.status(500).json({ message: "Failed to update gallery item" });
    }
};

module.exports = {
    all,
    gallery,
    add,
    remove,
    edit,
};