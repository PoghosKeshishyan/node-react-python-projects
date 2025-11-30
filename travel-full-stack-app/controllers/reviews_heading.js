const { prisma } = require("../prisma/prisma-client");

const all = async (req, res) => {
    const lang = req.query.lang || '';

    try {
        const reviewHeadings = await prisma.reviews_heading.findMany(lang && {
            where: { lang },
        });

        res.status(200).json(reviewHeadings);
    } catch {
        res.status(400).json({ message: "Failed to retrieve review headings" });
    }
};

const review_heading = async (req, res) => {
    const { id } = req.params;

    try {
        const reviewHeading = await prisma.reviews_heading.findUnique({ where: { id } });

        if (!reviewHeading) {
            return res.status(404).json({ message: "Review heading not found" });
        }

        res.status(200).json(reviewHeading);
    } catch {
        res.status(400).json({ message: "Failed to retrieve review heading" });
    }
};

const add = async (req, res) => {
    const data = req.body;

    if (!data.lang || !data.title) {
        return res.status(400).json({ message: "All fields are required" });
    }

    try {
        const reviewHeading = await prisma.reviews_heading.create({
            data: { ...data, authorId: req.user.id },
        });

        res.status(201).json(reviewHeading);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Failed to add review heading" });
    }
};

const remove = async (req, res) => {
    const { id } = req.params;

    try {
        await prisma.reviews_heading.delete({ where: { id } });
        res.status(200).json({ message: "Review heading deleted successfully" });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: "Review heading not found" });
        }

        res.status(500).json({ message: "Failed to delete review heading" });
    }
};

const edit = async (req, res) => {
    const { id } = req.params;
    const data = req.body;

    try {
        await prisma.reviews_heading.update({ where: { id }, data });
        res.status(200).json({ message: "Review heading updated successfully" });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: "Review heading not found" });
        }

        res.status(500).json({ message: "Failed to update review heading" });
    }
};

module.exports = {
    all,
    review_heading,
    add,
    remove,
    edit,
};