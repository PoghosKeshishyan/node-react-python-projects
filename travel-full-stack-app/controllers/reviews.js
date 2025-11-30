const { prisma } = require("../prisma/prisma-client");

const all = async (req, res) => {
    const lang = req.query.lang || '';

    try {
        const reviews = await prisma.review.findMany(lang && {
            where: { lang },
        });

        res.status(200).json(reviews);
    } catch {
        res.status(400).json({ message: "Failed to retrieve reviews" });
    }
};

const review = async (req, res) => {
    const { id } = req.params;

    try {
        const reviewItem = await prisma.review.findUnique({ where: { id } });

        if (!reviewItem) {
            return res.status(404).json({ message: "Review not found" });
        }

        res.status(200).json(reviewItem);
    } catch {
        res.status(400).json({ message: "Failed to retrieve review" });
    }
};

const add = async (req, res) => {
    const data = req.body;

    if (!data.lang || !data.img_url || !data.name || !data.review) {
        return res.status(400).json({ message: "All required fields must be provided" });
    }

    try {
        const review = await prisma.review.create({
            data: { ...data, authorId: req.user.id },
        });

        res.status(201).json(review);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Failed to add review" });
    }
};

const remove = async (req, res) => {
    const { id } = req.params;

    try {
        await prisma.review.delete({ where: { id } });
        res.status(200).json({ message: "Review deleted successfully" });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: "Review not found" });
        }

        res.status(500).json({ message: "Failed to delete review" });
    }
};

const edit = async (req, res) => {
    const { id } = req.params;
    const data = req.body;

    try {
        await prisma.review.update({ where: { id }, data });
        res.status(200).json({ message: "Review updated successfully" });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: "Review not found" });
        }

        res.status(500).json({ message: "Failed to update review" });
    }
};

module.exports = {
    all,
    review,
    add,
    remove,
    edit,
};