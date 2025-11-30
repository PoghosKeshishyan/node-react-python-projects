const { prisma } = require("../prisma/prisma-client");

const all = async (req, res) => {
    const lang = req.query.lang || '';

    try {
        const footers = await prisma.footer.findMany(lang && {
            where: { lang },
        });

        res.status(200).json(footers);
    } catch {
        res.status(400).json({ message: "Failed to retrieve footer data" });
    }
};

const footer = async (req, res) => {
    const { id } = req.params;

    try {
        const footer = await prisma.footer.findUnique({ where: { id } });

        if (!footer) {
            return res.status(404).json({ message: "Footer not found" });
        }

        res.status(200).json(footer);
    } catch {
        res.status(400).json({ message: "Failed to retrieve footer data" });
    }
};

const add = async (req, res) => {
    const data = req.body;

    if (!data.lang || !data.title || !data.links) {
        return res.status(400).json({ message: "All fields are required" });
    }

    try {
        const footer = await prisma.footer.create({
            data: { ...data, authorId: req.user.id },
        });

        res.status(201).json(footer);
    } catch (error) {
        res.status(500).json({ message: "Failed to add footer" });
    }
};

const remove = async (req, res) => {
    const { id } = req.params;

    try {
        await prisma.footer.delete({ where: { id } });
        res.status(200).json({ message: "Footer deleted successfully" });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: 'Footer not found' });
        }

        res.status(500).json({ message: "Failed to delete footer" });
    }
};

const edit = async (req, res) => {
    const { id } = req.params;
    const data = req.body;

    try {
        await prisma.footer.update({ where: { id }, data });
        res.status(200).json({ message: "Footer updated successfully" });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: 'Footer not found' });
        }

        res.status(500).json({ message: "Failed to update footer" });
    }
};

module.exports = {
    all,
    footer,
    add,
    remove,
    edit,
};