const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// -------------------- Get all order items --------------------
exports.getAllOrderItems = async (req, res) => {
  try {
    const orderItems = await prisma.orderItem.findMany({
      include: { order: true, block: true } // Include related order and block info
    });

    res.status(200).json({ data: orderItems, message: "Order items retrieved successfully" });
  } catch (error) {
    console.error("Error fetching order items:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Get order item by ID --------------------
exports.getOrderItemById = async (req, res) => {
  const { id } = req.params;

  try {
    const item = await prisma.orderItem.findUnique({
      where: { id: Number(id) },
      include: { order: true, block: true }
    });

    if (!item) return res.status(404).json({ message: "Order item not found" });

    res.status(200).json({ data: item, message: "Order item retrieved successfully" });
  } catch (error) {
    console.error("Error fetching order item:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Create a new order item --------------------
exports.createOrderItem = async (req, res) => {
  const { orderId, blockId, quantity } = req.body;

  try {
    const newItem = await prisma.orderItem.create({
      data: { orderId, blockId, quantity }
    });

    res.status(201).json({ data: newItem, message: "Order item created successfully" });
  } catch (error) {
    console.error("Error creating order item:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Update order item quantity --------------------
exports.updateOrderItem = async (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;

  try {
    const updatedItem = await prisma.orderItem.update({
      where: { id: Number(id) },
      data: { quantity }
    });

    res.status(200).json({ data: updatedItem, message: "Order item quantity updated successfully" });
  } catch (error) {
    console.error("Error updating order item:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Delete order item --------------------
exports.deleteOrderItem = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.orderItem.delete({ where: { id: Number(id) } });
    res.status(200).json({ message: "Order item deleted successfully" });
  } catch (error) {
    console.error("Error deleting order item:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};
