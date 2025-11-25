import User from "../models/user.model.js";

export const createUser = async (req, res) => {
    try {
        const {name, email, password} = req.body;
        if(!name) return res.status(400).json({message: "Name is Required!"});
        if(!email) return res.status(400).json({message: "Email is Required!"});
        if(!password) return res.status(400).json({message: "Password is Required!"});

        const isExist = await User.findOne({email});
        if(isExist) return res.status(400).json({message: "This email already have an account!"});

        const newUser = new User({
            name, email, password
        });
        await newUser.save();

        res.status(201).json({message: "User created!", newUser})
    } catch (error) {
        console.log("Error while creating user: ", error);
        res.status(500).json({message: "Something went wrong. Please try again!"});
    }
}

export const loginUser = async (req, res) => {
    
}