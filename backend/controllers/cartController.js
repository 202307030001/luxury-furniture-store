const Cart = require("../models/Cart");

// CREATE CART
exports.createCart = async (req, res) => {
  try {
    const cart = new Cart(req.body);
    const savedCart = await cart.save();

    res.status(201).json(savedCart);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET CARTS
exports.getCarts = async (req, res) => {
  try {
    const carts = await Cart.find();

    res.json(carts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};