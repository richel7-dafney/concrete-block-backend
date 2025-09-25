const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// -------------------- Create Order --------------------
exports.createOrder = async (req, res) => {
  const { userId, items } = req.body;
  // items = [{ blockId: 1, quantity: 10 }, { blockId: 2, quantity: 5 }]

  try {
    // Calculate total amount
    let totalAmount = 0;
    for (const item of items) {
      const block = await prisma.block.findUnique({ where: { id: item.blockId } });
      if (!block) return res.status(404).json({ message: `Block with id ${item.blockId} not found` });
      totalAmount += block.pricePerUnit * item.quantity;
    }

    // Create the order with items
    const order = await prisma.order.create({
      data: {
        userId,
        totalAmount,
        items: {
          create: items
        }
      },
      include: { items: true }
    });

    res.status(201).json({ data: order, message: "Order created successfully" });
  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Get All Orders --------------------
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      include: { items: true, user: true, payment: true }
    });

    res.status(200).json({ data: orders, message: "Orders retrieved successfully" });
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Get Order By ID --------------------
exports.getOrderById = async (req, res) => {
  const { id } = req.params;
  try {
    const order = await prisma.order.findUnique({
      where: { id: Number(id) },
      include: { items: true, user: true, payment: true }
    });

    if (!order) return res.status(404).json({ message: "Order not found" });

    res.status(200).json({ data: order, message: "Order retrieved successfully" });
  } catch (error) {
    console.error("Error fetching order:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Update Order Status --------------------
exports.updateOrderStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body; // PENDING, PROCESSING, SHIPPED, DELIVERED, CANCELED

  try {
    const updatedOrder = await prisma.order.update({
      where: { id: Number(id) },
      data: { status }
    });

    res.status(200).json({ data: updatedOrder, message: "Order status updated successfully" });
  } catch (error) {
    console.error("Error updating order:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Delete Order --------------------
exports.deleteOrder = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.order.delete({ where: { id: Number(id) } });
    res.status(200).json({ message: "Order deleted successfully" });
  } catch (error) {
    console.error("Error deleting order:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};
