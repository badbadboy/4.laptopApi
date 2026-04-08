const LaptopModel = require('../models/laptop.model');

async function findAll(req, res) {
  const laptops = await LaptopModel.find();
  res.status(200).json({
    message: 'Laptops retrieved successfully',
    laptops
  });
}

async function findById(req, res) {
  const id = req.params.id;
  const laptop = await LaptopModel.findById(id);
  res.status(200).json({
    message: 'Laptop retrieved successfully',
    laptop
  });
}

async function create(req, res) {
    const laptop = req.body;
    await LaptopModel.create(laptop);
    return res.status(201).json({message: "Create new laptop successfully"});
}

module.exports = {
  findAll,
  findById,
  create
};