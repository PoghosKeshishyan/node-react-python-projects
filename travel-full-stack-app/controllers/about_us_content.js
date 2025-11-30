const { prisma } = require("../prisma/prisma-client");

const all = async (req, res) => {
    const lang = req.query.lang || '';

    try {
        const about_us_content = await prisma.about_us_content.findMany(lang && {
            where: { lang },
        });

        res.status(200).json(about_us_content);
    } catch {
        res.status(400).json({ message: "Failed to retrieve about us content" });
    }
};

const about_us_content = async (req, res) => {
    const { id } = req.params;

    try {
        const aboutUs = await prisma.about_us_content.findUnique({ where: { id } });

        if (!aboutUs) {
            return res.status(404).json({ message: "About Us content not found" });
        }

        res.status(200).json(aboutUs);
    } catch {
        res.status(400).json({ message: "Failed to retrieve about us content" });
    }
};

const add = async (req, res) => {
    const data = req.body;

    if (
        !data.lang || 
        !data.heading || 
        !data.vid_url || 
        !data.vid_text || 
        !data.sub_heading || 
        !data.descr || 
        !data.btn_text || 
        !data.btn_url
    ) {
        return res.status(400).json({ message: "All fields are required" });
    }

    try {
        const about_us_content = await prisma.about_us_content.create({
            data: { ...data, authorId: req.user.id },
        });

        res.status(201).json(about_us_content);
    } catch (error) {
        res.status(500).json({ message: "Failed to add about us content" });
    }
};

const remove = async (req, res) => {
    const { id } = req.params;

    try {
        await prisma.about_us_content.delete({ where: { id } });
        res.status(200).json({ message: "About Us content deleted successfully" });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: 'About Us content not found' });
        }

        res.status(500).json({ message: "Failed to delete about us content" });
    }
};

const edit = async (req, res) => {
    const { id } = req.params;
    const data = req.body;

    try {
        await prisma.about_us_content.update({ where: { id }, data });
        res.status(200).json({ message: "About Us content updated successfully" });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: 'About Us content not found' });
        }

        res.status(500).json({ message: "Failed to update about us content" });
    }
};

module.exports = {
    all,
    about_us_content,
    add,
    remove,
    edit,
};