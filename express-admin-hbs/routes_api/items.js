const express = require('express');
const router = express.Router();
const { prisma } = require('../prisma/prisma-client');

router.get('/', async (req, res) => {
    try {
        const items = await prisma.item.findMany({
            orderBy: {
                createdAt: 'asc',
            },
        });
        
        res.status(200).json(items);
    } catch (error) {
        res.status(500).json({ message: 'Error while fetching data' });
    }
});

module.exports = router;