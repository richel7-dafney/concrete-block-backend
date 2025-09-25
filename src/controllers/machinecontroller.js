const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// -------------------- Create a machine --------------------
exports.createMachine = async (req, res) => {
  const { name, description } = req.body;

  try {
    const existingMachine = await prisma.machine.findUnique({ where: { name } });
    if (existingMachine) {
      return res.status(400).json({ message: "Machine with this name already exists" });
    }

    const newMachine = await prisma.machine.create({
      data: { name, description }
    });

    res.status(201).json({ data: newMachine, message: "Machine created successfully" });
  } catch (error) {
    console.error("Error creating machine:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Get all machines --------------------
exports.getAllMachines = async (req, res) => {
  try {
    const machines = await prisma.machine.findMany();
    res.status(200).json({ data: machines, message: "Machines retrieved successfully" });
  } catch (error) {
    console.error("Error fetching machines:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Get machine by ID --------------------
exports.getMachineById = async (req, res) => {
  const { id } = req.params;

  try {
    const machine = await prisma.machine.findUnique({ where: { id: Number(id) } });
    if (!machine) return res.status(404).json({ message: "Machine not found" });

    res.status(200).json({ data: machine, message: "Machine retrieved successfully" });
  } catch (error) {
    console.error("Error fetching machine:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Update machine --------------------
exports.updateMachine = async (req, res) => {
  const { id } = req.params;
  const { name, description } = req.body;

  try {
    const updatedMachine = await prisma.machine.update({
      where: { id: Number(id) },
      data: { name, description }
    });

    res.status(200).json({ data: updatedMachine, message: "Machine updated successfully" });
  } catch (error) {
    console.error("Error updating machine:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Delete machine --------------------
exports.deleteMachine = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.machine.delete({ where: { id: Number(id) } });
    res.status(200).json({ message: "Machine deleted successfully" });
  } catch (error) {
    console.error("Error deleting machine:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};
