const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Create a new block
exports.createBlock = async (req, res) => {
  const { name, description, blocksPerBag, pricePerUnit } = req.body;
  try {
    const newBlock = await prisma.block.create({
      data: { name, description, blocksPerBag, pricePerUnit }
    });

    res.status(201).json({
      data: newBlock,
      message: "Block created successfully"
    });
  } catch (error) {
    console.error("Error creating block:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// Get all blocks
exports.getAllBlocks = async (req, res) => {
  try {
    const blocks = await prisma.block.findMany();
    res.status(200).json({
      data: blocks,
      message: "Blocks retrieved successfully"
    });
  } catch (error) {
    console.error("Error fetching blocks:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// Get a block by ID
exports.getBlockById = async (req, res) => {
  const { id } = req.params;
  try {
    const block = await prisma.block.findUnique({ where: { id: Number(id) } });
    if (!block) return res.status(404).json({ message: "Block not found" });

    res.status(200).json({
      data: block,
      message: "Block retrieved successfully"
    });
  } catch (error) {
    console.error("Error fetching block:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// Update a block
exports.updateBlock = async (req, res) => {
  const { id } = req.params;
  const { name, description, blocksPerBag, pricePerUnit } = req.body;

  try {
    const updatedBlock = await prisma.block.update({
      where: { id: Number(id) },
      data: { name, description, blocksPerBag, pricePerUnit }
    });

    res.status(200).json({
      data: updatedBlock,
      message: "Block updated successfully"
    });
  } catch (error) {
    console.error("Error updating block:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// Delete a block
exports.deleteBlock = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.block.delete({ where: { id: Number(id) } });
    res.status(200).json({ message: "Block deleted successfully" });
  } catch (error) {
    console.error("Error deleting block:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};
