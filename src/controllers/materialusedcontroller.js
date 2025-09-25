const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Record material used for a production run
exports.createMaterialUsed = async (req, res) => {
  const { productionRunId, materialId, quantityUsed } = req.body;

  try {
    const materialUsed = await prisma.materialUsed.create({
      data: { productionRunId, materialId, quantityUsed }
    });

    res.status(201).json({
      data: materialUsed,
      message: "Material usage recorded successfully"
    });
  } catch (error) {
    console.error("Error recording material usage:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// Get all material usages
exports.getAllMaterialUsed = async (req, res) => {
  try {
    const materialUsages = await prisma.materialUsed.findMany({
      include: {
        productionRun: true,
        material: true
      }
    });

    res.status(200).json({
      data: materialUsages,
      message: "Material usages retrieved successfully"
    });
  } catch (error) {
    console.error("Error fetching material usages:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// Get material usage by ID
exports.getMaterialUsedById = async (req, res) => {
  const { id } = req.params;

  try {
    const materialUsage = await prisma.materialUsed.findUnique({
      where: { id: Number(id) },
      include: { productionRun: true, material: true }
    });

    if (!materialUsage)
      return res.status(404).json({ message: "Material usage not found" });

    res.status(200).json({
      data: materialUsage,
      message: "Material usage retrieved successfully"
    });
  } catch (error) {
    console.error("Error fetching material usage:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// Update material usage
exports.updateMaterialUsed = async (req, res) => {
  const { id } = req.params;
  const { productionRunId, materialId, quantityUsed } = req.body;

  try {
    const updatedUsage = await prisma.materialUsed.update({
      where: { id: Number(id) },
      data: { productionRunId, materialId, quantityUsed }
    });

    res.status(200).json({
      data: updatedUsage,
      message: "Material usage updated successfully"
    });
  } catch (error) {
    console.error("Error updating material usage:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// Delete material usage
exports.deleteMaterialUsed = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.materialUsed.delete({ where: { id: Number(id) } });
    res.status(200).json({ message: "Material usage deleted successfully" });
  } catch (error) {
    console.error("Error deleting material usage:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};
