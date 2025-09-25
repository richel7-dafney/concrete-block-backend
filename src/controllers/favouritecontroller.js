const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// -------------------- Get all favourites --------------------
exports.getAllFavourites = async (req, res) => {
  try {
    const favourites = await prisma.favourite.findMany({
      include: { user: true, block: true }
    });
    res.status(200).json({ data: favourites, message: "Favourites retrieved successfully" });
  } catch (error) {
    console.error("Error fetching favourites:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Get favourite by ID --------------------
exports.getFavouriteById = async (req, res) => {
  const { id } = req.params;
  try {
    const favourite = await prisma.favourite.findUnique({
      where: { id: Number(id) },
      include: { user: true, block: true }
    });

    if (!favourite) return res.status(404).json({ message: "Favourite not found" });

    res.status(200).json({ data: favourite, message: "Favourite retrieved successfully" });
  } catch (error) {
    console.error("Error fetching favourite:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Create a new favourite --------------------
exports.createFavourite = async (req, res) => {
  const { userId, blockId } = req.body;

  try {
    const newFavourite = await prisma.favourite.create({
      data: { userId, blockId }
    });

    res.status(201).json({ data: newFavourite, message: "Favourite added successfully" });
  } catch (error) {
    console.error("Error creating favourite:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// -------------------- Delete a favourite --------------------
exports.deleteFavourite = async (req, res) => {
  const { id } = req.params;

  try {
    await prisma.favourite.delete({ where: { id: Number(id) } });
    res.status(200).json({ message: "Favourite removed successfully" });
  } catch (error) {
    console.error("Error deleting favourite:", error);
    res.status(500).json({ message: `Server error: ${error.message}` });
  }
};
