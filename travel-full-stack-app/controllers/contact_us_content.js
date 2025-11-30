const { prisma } = require("../prisma/prisma-client");

const all = async (req, res) => {
    const lang = req.query.lang || '';

    try {
        const contact_us_content = await prisma.contact_us_content.findMany(lang && {
            where: { lang },
        });

        res.status(200).json(contact_us_content);
    } catch {
        res.status(400).json({ message: "Failed to retrieve contact us content" });
    }
};

const contact_us_content = async (req, res) => {
    const { id } = req.params;

    try {
        const contactUs = await prisma.contact_us_content.findUnique({ where: { id } });

        if (!contactUs) {
            return res.status(404).json({ message: "Contact Us content not found" });
        }

        res.status(200).json(contactUs);
    } catch {
        res.status(400).json({ message: "Failed to retrieve contact us content" });
    }
};

const add = async (req, res) => {
    const data = req.body;

    if (
        !data.lang || 
        !data.heading || 
        !data.img_url || 
        !data.map_url || 
        !data.map_text || 
        !data.form_heading || 
        !data.form_input_name_placeholder || 
        !data.form_input_email_placeholder || 
        !data.form_textarea_placeholder || 
        !data.btn_text || 
        !data.message_send_ok || 
        !data.message_send_error
    ) {
        return res.status(400).json({ message: "All fields are required" });
    }

    try {
        const contact_us_content = await prisma.contact_us_content.create({
            data: { ...data, authorId: req.user.id },
        });

        res.status(201).json(contact_us_content);
    } catch (error) {
        res.status(500).json({ message: "Failed to add contact us content" });
    }
};

const remove = async (req, res) => {
    const { id } = req.params;

    try {
        await prisma.contact_us_content.delete({ where: { id } });
        res.status(200).json({ message: "Contact Us content deleted successfully" });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: "Contact Us content not found" });
        }

        res.status(500).json({ message: "Failed to delete contact us content" });
    }
};

const edit = async (req, res) => {
    const { id } = req.params;
    const data = req.body;

    try {
        await prisma.contact_us_content.update({ where: { id }, data });
        res.status(200).json({ message: "Contact Us content updated successfully" });
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ message: "Contact Us content not found" });
        }

        res.status(500).json({ message: "Failed to update contact us content" });
    }
};

module.exports = {
    all,
    contact_us_content,
    add,
    remove,
    edit,
};