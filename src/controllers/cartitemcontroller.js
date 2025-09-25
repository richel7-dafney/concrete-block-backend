const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// -------------------- Add item to cart --------------------
exports.addItemToCart = async (req, res) => {
  const { cartId, blockId, quantity } = req.body;

  try {
    // Check if the item already exists in the cart
    const existingItem = await prisma.cartItem.findUnique({
      where: { cartId_blockId: { cartId: Number(cartId), blockId: Number(blockId) } }
    });

    if (existingItem) {
      return res.status(400).json({ message: "Block already in cart. Use update to change quantity." });
    }

    const newItem = await prisma.cartItem.create({
      data: {
        cartId: Number(cartId),
        blockId: Number(blockId),
        quantity: Number(quantity)
      }
    });

    res.status(201).json({ data: newItem, message: "Block added to cart successfully" });
  } catch (error) {
    console.error("Error adding item to cart:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Update item quantity --------------------
exports.updateCartItem = async (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;

  try {
    const updatedItem = await prisma.cartItem.update({
      where: { id: Number(id) },
      data: { quantity: Number(quantity) }
    });

    res.status(200).json({ data: updatedItem, message: "Cart item updated successfully" });
  } catch (error) {
    console.error("Error updating cart item:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Get all items in a cart --------------------
exports.getItemsByCart = async (req, res) => {
  const { cartId } = req.params;

  try {
    const items = await prisma.cartItem.findMany({
      where: { cartId: Number(cartId) },
      include: { block: true }
    });

    res.status(200).json({ data: items, message: "Cart items retrieved successfully" });
  } catch (error) {
    console.error("Error fetching cart items:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Delete an item from cart --------------------
exports.deleteCartItem = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.cartItem.delete({ where: { id: Number(id) } });
    res.status(200).json({ message: "Cart item deleted successfully" });
  } catch (error) {
    console.error("Error deleting cart item:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};
