import User from "../Model/user.js";

export const createUser = async (req, res) => {
    try {
        const { userId, name, email, department, salary } = req.body;

        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(400).json({ message: "User already exists with this email" });
        }

        const user = await User.create({
            userId,
            name,
            email,
            department,
            salary,
        });

        res.status(201).json({
            message: "User created successfully",
            user,
        });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};


export const getUsers = async (req, res) => {
    try {
        const users = await User.find().sort({ createdAt: -1 });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};


export const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) return res.status(404).json({ message: "User not found" });

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};


export const updateUser = async (req, res) => {
    try {
        const { name, email, department, salary } = req.body;

        const user = await User.findByIdAndUpdate(
            req.params.id,
            { name, email, department, salary },
            { new: true }
        );

        if (!user) return res.status(404).json({ message: "User not found" });

        res.json({
            message: "User updated successfully",
            user,
        });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};


export const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) return res.status(404).json({ message: "User not found" });

        res.json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};
