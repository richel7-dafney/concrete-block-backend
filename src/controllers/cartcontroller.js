const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// -------------------- Get cart by user --------------------
exports.getCartByUser = async (req, res) => {
  const { userId } = req.params;

  try {
    const cart = await prisma.cart.findUnique({
      where: { userId: Number(userId) },
      include: { items: { include: { block: true } } }
    });

    if (!cart) return res.status(404).json({ message: "Cart not found" });

    res.status(200).json({ data: cart, message: "Cart retrieved successfully" });
  } catch (error) {
    console.error("Error fetching cart:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Get cart by ID --------------------
exports.getCartById = async (req, res) => {
  const { id } = req.params;

  try {
    const cart = await prisma.cart.findUnique({
      where: { id: Number(id) },
      include: { items: { include: { block: true } } }
    });

    if (!cart) return res.status(404).json({ message: "Cart not found" });

    res.status(200).json({ data: cart, message: "Cart retrieved successfully" });
  } catch (error) {
    console.error("Error fetching cart:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Create cart --------------------
exports.createCart = async (req, res) => {
  const { userId } = req.body;

  try {
    const existingCart = await prisma.cart.findUnique({ where: { userId: Number(userId) } });
    if (existingCart) {
      return res.status(400).json({ message: "Cart already exists for this user" });
    }

    const newCart = await prisma.cart.create({ data: { userId: Number(userId) } });
    res.status(201).json({ data: newCart, message: "Cart created successfully" });
  } catch (error) {
    console.error("Error creating cart:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Update cart (optional: change userId) --------------------
exports.updateCart = async (req, res) => {
  const { id } = req.params;
  const { userId } = req.body;

  try {
    const updatedCart = await prisma.cart.update({
      where: { id: Number(id) },
      data: { userId: Number(userId) }
    });

    res.status(200).json({ data: updatedCart, message: "Cart updated successfully" });
  } catch (error) {
    console.error("Error updating cart:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Delete cart --------------------
exports.deleteCart = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.cart.delete({ where: { id: Number(id) } });
    res.status(200).json({ message: "Cart deleted successfully" });
  } catch (error) {
    console.error("Error deleting cart:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};
