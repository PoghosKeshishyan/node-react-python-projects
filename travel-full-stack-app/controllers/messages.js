const { prisma } = require("../prisma/prisma-client");

const all = async (req, res) => {
    try {
        const messages = await prisma.message.findMany({
            orderBy: { createdAt: "desc" },
        });

        res.status(200).json(messages);
    } catch (error) {
        res.status(500).json({ message: "Failed to retrieve messages" });
    }
};

const add = async (req, res) => {
    const data = req.body;

    if (!data.name || !data.email || !data.message) {
        return res.status(400).json({ message: "All fields are required" });
    }

    try {
        const newMessage = await prisma.message.create({ data });
        res.status(201).json(newMessage);
    } catch (error) {
        res.status(500).json({ message: "Failed to add message" });
    }
};

const remove = async (req, res) => {
    const { id } = req.params;

    try {
        await prisma.message.delete({ where: { id } });
        res.status(200).json({ message: "Message deleted successfully" });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: "Message not found" });
        }

        res.status(500).json({ message: "Failed to delete message" });
    }
};

module.exports = {
    all,
    add,
    remove,
};