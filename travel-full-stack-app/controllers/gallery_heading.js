const { prisma } = require("../prisma/prisma-client");

const all = async (req, res) => {
    const lang = req.query.lang || '';

    try {
        const gallery_headings = await prisma.gallery_heading.findMany(lang && {
            where: { lang },
        });

        res.status(200).json(gallery_headings);
    } catch {
        res.status(400).json({ message: "Failed to retrieve gallery headings" });
    }
};

const gallery_heading = async (req, res) => {
    const { id } = req.params;

    try {
        const galleryHeading = await prisma.gallery_heading.findUnique({ where: { id } });

        if (!galleryHeading) {
            return res.status(404).json({ message: "Gallery heading not found" });
        }

        res.status(200).json(galleryHeading);
    } catch {
        res.status(400).json({ message: "Failed to retrieve gallery heading" });
    }
};

const add = async (req, res) => {
    const data = req.body;

    if (!data.lang || !data.heading) {
        return res.status(400).json({ message: "All fields are required" });
    }

    try {
        const gallery_heading = await prisma.gallery_heading.create({
            data: { ...data, authorId: req.user.id },
        });

        res.status(201).json(gallery_heading);
    } catch (error) {
        res.status(500).json({ message: "Failed to add gallery heading" });
    }
};

const remove = async (req, res) => {
    const { id } = req.params;

    try {
        await prisma.gallery_heading.delete({ where: { id } });
        res.status(200).json({ message: "Gallery heading deleted successfully" });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: 'Gallery heading not found' });
        }

        res.status(500).json({ message: "Failed to delete gallery heading" });
    }
};

const edit = async (req, res) => {
    const { id } = req.params;
    const data = req.body;

    try {
        await prisma.gallery_heading.update({ where: { id }, data });
        res.status(200).json({ message: "Gallery heading updated successfully" });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: 'Gallery heading not found' });
        }

        res.status(500).json({ message: "Failed to update gallery heading" });
    }
};

module.exports = {
    all,
    gallery_heading,
    add,
    remove,
    edit,
};