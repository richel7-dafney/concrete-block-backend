const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Create a new ProductionRun
exports.createProductionRun = async (req, res) => {
  const { blockId, producerId, machineId, palletsProduced, pricePerUnitUsed } = req.body;

  try {
    // 1️⃣ Find the block to get blocksPerBag
    const block = await prisma.block.findUnique({ where: { id: Number(blockId) } });
    if (!block) return res.status(404).json({ message: "Block not found" });

    // 2️⃣ Calculate quantityProduced and cementBagsUsed
    const quantityProduced = palletsProduced * block.blocksPerBag; // total blocks
    const cementBagsUsed = quantityProduced / block.blocksPerBag;

    // 3️⃣ Create the ProductionRun
    const productionRun = await prisma.productionRun.create({
      data: {
        blockId: Number(blockId),
        producerId: Number(producerId),
        machineId: Number(machineId),
        palletsProduced: Number(palletsProduced),
        quantityProduced,
        cementBagsUsed,
        pricePerUnitUsed: Number(pricePerUnitUsed)
      }
    });

    res.status(201).json({
      data: productionRun,
      message: `Production run created. Cement bags used: ${cementBagsUsed}`
    });

  } catch (error) {
    console.error("Error creating production run:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// Get all ProductionRuns
exports.getAllProductionRuns = async (req, res) => {
  try {
    const runs = await prisma.productionRun.findMany({
      include: {
        block: true,
        producer: true,
        machine: true,
        materialsUsed: true
      }
    });
    res.status(200).json({ data: runs });
  } catch (error) {
    console.error("Error fetching production runs:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// Get a ProductionRun by ID
exports.getProductionRunById = async (req, res) => {
  const { id } = req.params;
  try {
    const run = await prisma.productionRun.findUnique({
      where: { id: Number(id) },
      include: { block: true, producer: true, machine: true, materialsUsed: true }
    });
    if (!run) return res.status(404).json({ message: "Production run not found" });
    res.status(200).json({ data: run });
  } catch (error) {
    console.error("Error fetching production run:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// Update a ProductionRun
exports.updateProductionRun = async (req, res) => {
  const { id } = req.params;
  const { blockId, producerId, machineId, palletsProduced, pricePerUnitUsed } = req.body;

  try {
    // Find the block if blockId is updated
    let block = null;
    if (blockId) {
      block = await prisma.block.findUnique({ where: { id: Number(blockId) } });
      if (!block) return res.status(404).json({ message: "Block not found" });
    }

    // Calculate updated quantityProduced and cementBagsUsed if relevant
    let quantityProduced, cementBagsUsed;
    if (palletsProduced || blockId) {
      const blocksPerBag = block ? block.blocksPerBag : undefined;
      const oldRun = await prisma.productionRun.findUnique({ where: { id: Number(id) } });
      const effectiveBlocksPerBag = blocksPerBag || (await prisma.block.findUnique({ where: { id: oldRun.blockId } })).blocksPerBag;
      const effectivePallets = palletsProduced || oldRun.palletsProduced;
      quantityProduced = effectivePallets * effectiveBlocksPerBag;
      cementBagsUsed = quantityProduced / effectiveBlocksPerBag;
    }

    const updatedRun = await prisma.productionRun.update({
      where: { id: Number(id) },
      data: {
        blockId: blockId ? Number(blockId) : undefined,
        producerId: producerId ? Number(producerId) : undefined,
        machineId: machineId ? Number(machineId) : undefined,
        palletsProduced: palletsProduced ? Number(palletsProduced) : undefined,
        quantityProduced: quantityProduced,
        cementBagsUsed: cementBagsUsed,
        pricePerUnitUsed: pricePerUnitUsed ? Number(pricePerUnitUsed) : undefined
      }
    });

    res.status(200).json({ data: updatedRun, message: "Production run updated successfully" });
  } catch (error) {
    console.error("Error updating production run:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// Delete a ProductionRun
exports.deleteProductionRun = async (req, res) => {
  const { id } = req.params;
  try {
    await prisma.productionRun.delete({ where: { id: Number(id) } });
    res.status(200).json({ message: "Production run deleted successfully" });
  } catch (error) {
    console.error("Error deleting production run:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};
