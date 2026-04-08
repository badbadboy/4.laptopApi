var express = require('express');
var router = express.Router();
// const LaptopModel = require('../models/laptop.model');



// router.get('/', async (req, res) => {
//   try {
//     const laptops = await LaptopModel.find();
//     return res.status(200).json({ message: 'Laptop retrieves successfully', laptops });
//   } catch (error) {
//     console.error('GET /api/laptops error', error);
//     return res.status(500).json({ message: 'Error retrieving laptops', error: error.message });
//   }
// });

// router.get('/:id', async (req, res) => {
//   try {
//     const id = req.params.id;
//     const laptop = await LaptopModel.findById(id);
//     if (!laptop) {
//       return res.status(404).json({ message: 'Laptop not found' });
//     }
//     return res.status(200).json({ message: 'Laptop retrieved successfully', laptop });
//   } catch (error) {
//     console.error('GET /api/laptops/:id error', error);
//     return res.status(500).json({ message: 'Error retrieving laptop', error: error.message });
//   }
// });

// router.post('/', async (req, res) => {
//   try {
//     const laptop = req.body;
//     const createdLaptop = await LaptopModel.create(laptop);
//     return res.status(201).json({ message: 'Laptop created successfully', laptop: createdLaptop });
//   } catch (error) {
//     console.error('POST /api/laptops error', error);
//     return res.status(500).json({ message: 'Error creating laptop', error: error.message });
//   }
// });

const { findAll, findById, create } = require('../controllers/laptop.controller');
const { JsonWebTokenError } = require('jsonwebtoken');
const jwt = require('jsonwebtoken');
const authenticateToken = (req, res, next) => {
const authHeader = req.header('Authorization');
if(!authHeader){
    res.status(401).send("Access Denied!");
}
const token = authHeader.split(" ")[1];
if(!token){
    res.status(401).send("Access Denied!");
}
try{
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.account = decoded;
    next();
}catch(err){
    res.status(400).send("Invalid Token!");
}
};

router.get('/', findAll);
router.get('/:id', findById);
// router.post('/', create);
router.post('/', authenticateToken, create);

module.exports = router;
