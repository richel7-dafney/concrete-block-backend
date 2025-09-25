const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const bcrypt = require("bcryptjs");

exports.CreateUser = async (req, res) => {
    const { email, password, name, phone, address, role } = req.body;

    try {
        // Basic validation
        if (!email || !password || !name) {
            return res.status(400).json({ message: "Name, email, and password are required" });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Save user with hashed password
        const newuser = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                phone,
                address,
                role
            }
        });

        res.status(201).json({
            data: newuser,
            message: "User created successfully"
        });
    } catch (error) {
        console.error("Error creating user:", error);
        return res.status(500).json({ message: `Server error: ${error.message}` });
    }
};

exports.getUsers=async(req,res)=>{


try{
const user=await prisma.user.findMany();
   if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      data: user,
      message: "User retrieved successfully",
    });

}
catch(error){
     console.error("Error fetching user:", error); 
     return res.status(500).json({ message: `Server error: ${error.message}` });

}
};

exports.getUserById = async (req, res) => {
    const { id } = req.params; 

    try {
        const user = await prisma.user.findUnique({
            where: { id: String(id) }, 
        });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({
            data: user,
            message: "User retrieved successfully",
        });
    } catch (error) {
        console.error("Error fetching user:", error);
        res.status(500).json({ message: `Server error: ${error.message}` });
    }
};


exports.updateUser = async (req, res) => {
    const { id } = req.params;
    const { email, password, name, phone, address, role } = req.body;

    try {
        let updateData = { email, name, phone, address, role };

        // If password is provided, hash it before updating
        if (password) {
            const hashedPassword = await bcrypt.hash(password, 10);
            updateData.password = hashedPassword;
        }

        const updatedUser = await prisma.user.update({
            where: { id: Number(id) },  // safer to use Number instead of String
            data: updateData
        });

        res.status(200).json({
            data: updatedUser,
            message: "User updated successfully"
        });
    } catch (error) {
        console.error("Error updating user:", error);
        res.status(500).json({ message: `Server error: ${error.message}` });
    }
};


exports.deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        await prisma.user.delete({
            where: { id: String(id) },
        });
        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        console.error("Error deleting user:", error);
        res.status(500).json({ message: `Server error: ${error.message}` });
    }
};
