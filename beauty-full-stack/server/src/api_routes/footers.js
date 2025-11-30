const express = require('express');
const router = express.Router();
const { prisma } = require('../../prisma/prisma-client');

router.get('/', async (req, res) => {
    try {
        const footer_social_links = await prisma.footer_social_link.findMany();
        const footer_feedback = await prisma.footer_feedback.findFirst();
        res.status(200).json({ footer_social_links, footer_feedback });
    } catch (error) {
        res.status(500).json({ message: 'Error while fetching data' });
    }
});

module.exports = router;