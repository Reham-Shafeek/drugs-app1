const express = require('express');
const router = express.Router();
const { getAllDrugs, getDrugById, createDrug, updateDrug, deleteDrug } = require('../controllers/drugController');

router.get('/', getAllDrugs);
router.get('/:id', getDrugById);
router.post('/', createDrug);
router.put('/:id', updateDrug);
router.delete('/:id', deleteDrug);

module.exports = router;
