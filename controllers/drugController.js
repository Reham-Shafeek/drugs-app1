const Drug = require('../models/Drug');

// @desc    Get all drugs
// @route   GET /api/drugs
const getAllDrugs = async (req, res) => {
    try {
        const drugs = await Drug.find();
        res.json(drugs);
    } catch (error) {
        console.error('Error fetching drugs:', error.message);
        res.status(500).json({ error: 'Server error while fetching drugs.' });
    }
};

// @desc    Get single drug by ID
// @route   GET /api/drugs/:id
const getDrugById = async (req, res) => {
    try {
        const drug = await Drug.findById(req.params.id);
        if (!drug) {
            return res.status(404).json({ error: 'Drug not found.' });
        }
        res.json(drug);
    } catch (error) {
        if (error.kind === 'ObjectId') {
            return res.status(404).json({ error: 'Drug not found.' });
        }
        console.error('Error fetching drug:', error.message);
        res.status(500).json({ error: 'Server error while fetching drug.' });
    }
};

// @desc    Create a new drug
// @route   POST /api/drugs
const createDrug = async (req, res) => {
    try {
        const { name, price, description, image } = req.body;

        if (!name || price === undefined || price === null) {
            return res.status(400).json({ error: 'Name and price are required.' });
        }

        const newDrug = await Drug.create({
            name,
            price,
            description: description || '',
            image: image || '',
        });

        res.status(201).json(newDrug);
    } catch (error) {
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map((e) => e.message);
            return res.status(400).json({ error: messages.join(', ') });
        }
        console.error('Error creating drug:', error.message);
        res.status(500).json({ error: 'Server error while creating drug.' });
    }
};

// @desc    Update a drug by ID
// @route   PUT /api/drugs/:id
const updateDrug = async (req, res) => {
    try {
        const { name, price, description, image } = req.body;
        const drug = await Drug.findById(req.params.id);

        if (!drug) {
            return res.status(404).json({ error: 'Drug not found.' });
        }

        if (name !== undefined) drug.name = name;
        if (price !== undefined) drug.price = Math.max(0, Number(price));
        if (description !== undefined) drug.description = description;
        if (image !== undefined) drug.image = image;

        await drug.save();
        res.json(drug);
    } catch (error) {
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map((e) => e.message);
            return res.status(400).json({ error: messages.join(', ') });
        }
        if (error.kind === 'ObjectId') {
            return res.status(404).json({ error: 'Drug not found.' });
        }
        console.error('Error updating drug:', error.message);
        res.status(500).json({ error: 'Server error while updating drug.' });
    }
};

// @desc    Delete a drug by ID
// @route   DELETE /api/drugs/:id
const deleteDrug = async (req, res) => {
    try {
        const drug = await Drug.findByIdAndDelete(req.params.id);

        if (!drug) {
            return res.status(404).json({ error: 'Drug not found.' });
        }

        res.json({ message: 'Drug deleted successfully.' });
    } catch (error) {
        // Handle invalid ObjectId format
        if (error.kind === 'ObjectId') {
            return res.status(404).json({ error: 'Drug not found.' });
        }
        console.error('Error deleting drug:', error.message);
        res.status(500).json({ error: 'Server error while deleting drug.' });
    }
};

module.exports = { getAllDrugs, getDrugById, createDrug, updateDrug, deleteDrug };
