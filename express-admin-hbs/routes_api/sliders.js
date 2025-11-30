const express = require('express');
const router = express.Router();
const { prisma } = require('../prisma/prisma-client');

router.get('/', async (req, res) => {
    try {
        const sliders = await prisma.slider.findMany({
            orderBy: {
                createdAt: 'asc',
            },
        });

        const slidersWithFullUrl = sliders.map(elem => ({
            ...elem,
            image: `${req.baseFullUrl}/media/${elem.image}`
        }));

        res.status(200).json(slidersWithFullUrl);
    } catch (error) {
        res.status(500).json({ message: 'Error while fetching data' });
    }
});

module.exports = router;