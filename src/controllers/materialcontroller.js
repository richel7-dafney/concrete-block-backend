const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// Create a new material
exports.createMaterial = async (req, res) => {
  const { name, currentStock } = req.body;

  try {
    const newMaterial = await prisma.material.create({
      data: { name, currentStock }
    });

    res.status(201).json({
      data: newMaterial,
      message: "Material created successfully"
    });
  } catch (error) {
    console.error("Error creating material:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// Get all materials
exports.getAllMaterials = async (req, res) => {
  try {
    const materials = await prisma.material.findMany();
    res.status(200).json({
      data: materials,
      message: "Materials retrieved successfully"
    });
  } catch (error) {
    console.error("Error fetching materials:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// Get material by ID
exports.getMaterialById = async (req, res) => {
  const { id } = req.params;

  try {
    const material = await prisma.material.findUnique({
      where: { id: Number(id) }
    });

    if (!material) return res.status(404).json({ message: "Material not found" });

    res.status(200).json({
      data: material,
      message: "Material retrieved successfully"
    });
  } catch (error) {
    console.error("Error fetching material:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// Update a material
exports.updateMaterial = async (req, res) => {
  const { id } = req.params;
  const { name, currentStock } = req.body;

  try {
    const updatedMaterial = await prisma.material.update({
      where: { id: Number(id) },
      data: { name, currentStock }
    });

    res.status(200).json({
      data: updatedMaterial,
      message: "Material updated successfully"
    });
  } catch (error) {
    console.error("Error updating material:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// Delete a material
exports.deleteMaterial = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.material.delete({ where: { id: Number(id) } });
    res.status(200).json({ message: "Material deleted successfully" });
  } catch (error) {
    console.error("Error deleting material:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};
