const mongoose = require('mongoose');

const laptopSchema = new mongoose.Schema({
    name: String,
    brand: String,
    price: Number,
    description: String
});

module.exports = mongoose.model('Laptop', laptopSchema);
