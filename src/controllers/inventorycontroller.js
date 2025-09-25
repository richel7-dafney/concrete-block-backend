const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Create inventory record for a block
exports.createInventory = async (req, res) => {
  const { blockId, currentStock } = req.body;

  try {
    const inventory = await prisma.inventory.create({
      data: { blockId, currentStock }
    });

    res.status(201).json({
      data: inventory,
      message: "Inventory record created successfully"
    });
  } catch (error) {
    console.error("Error creating inventory:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// Get all inventory records
exports.getAllInventory = async (req, res) => {
  try {
    const inventoryList = await prisma.inventory.findMany({
      include: { block: true }
    });

    res.status(200).json({
      data: inventoryList,
      message: "Inventory records retrieved successfully"
    });
  } catch (error) {
    console.error("Error fetching inventory:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// Get inventory by ID
exports.getInventoryById = async (req, res) => {
  const { id } = req.params;

  try {
    const inventory = await prisma.inventory.findUnique({
      where: { id: Number(id) },
      include: { block: true }
    });

    if (!inventory) return res.status(404).json({ message: "Inventory not found" });

    res.status(200).json({
      data: inventory,
      message: "Inventory retrieved successfully"
    });
  } catch (error) {
    console.error("Error fetching inventory:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// Update inventory
exports.updateInventory = async (req, res) => {
  const { id } = req.params;
  const { blockId, currentStock } = req.body;

  try {
    const updatedInventory = await prisma.inventory.update({
      where: { id: Number(id) },
      data: { blockId, currentStock }
    });

    res.status(200).json({
      data: updatedInventory,
      message: "Inventory updated successfully"
    });
  } catch (error) {
    console.error("Error updating inventory:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// Delete inventory
exports.deleteInventory = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.inventory.delete({ where: { id: Number(id) } });
    res.status(200).json({ message: "Inventory deleted successfully" });
  } catch (error) {
    console.error("Error deleting inventory:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};
