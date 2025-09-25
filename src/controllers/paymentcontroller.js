const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// -------------------- Get all payments --------------------
exports.getAllPayments = async (req, res) => {
  try {
    const payments = await prisma.payment.findMany({
      include: { user: true, order: true } // Include related user and order info
    });

    res.status(200).json({ data: payments, message: "Payments retrieved successfully" });
  } catch (error) {
    console.error("Error fetching payments:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Get payment by ID --------------------
exports.getPaymentById = async (req, res) => {
  const { id } = req.params;

  try {
    const payment = await prisma.payment.findUnique({
      where: { id: Number(id) },
      include: { user: true, order: true }
    });

    if (!payment) return res.status(404).json({ message: "Payment not found" });

    res.status(200).json({ data: payment, message: "Payment retrieved successfully" });
  } catch (error) {
    console.error("Error fetching payment:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Create a new payment --------------------
exports.createPayment = async (req, res) => {
  const { orderId, userId, amount, paymentMethod } = req.body;

  try {
    const newPayment = await prisma.payment.create({
      data: { orderId, userId, amount, paymentMethod }
    });

    res.status(201).json({ data: newPayment, message: "Payment created successfully" });
  } catch (error) {
    console.error("Error creating payment:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Update a payment --------------------
exports.updatePayment = async (req, res) => {
  const { id } = req.params;
  const { amount, paymentMethod } = req.body;

  try {
    const updatedPayment = await prisma.payment.update({
      where: { id: Number(id) },
      data: { amount, paymentMethod }
    });

    res.status(200).json({ data: updatedPayment, message: "Payment updated successfully" });
  } catch (error) {
    console.error("Error updating payment:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Delete a payment --------------------
exports.deletePayment = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.payment.delete({ where: { id: Number(id) } });
    res.status(200).json({ message: "Payment deleted successfully" });
  } catch (error) {
    console.error("Error deleting payment:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};
