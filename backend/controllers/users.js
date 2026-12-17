
import User from '../models/users.js';

import { generateToken } from '../utils/generateToken.js';


export const getUsers = async (req, res) => {
    const users = await User.find();
    res.json(users);
};

export const getUserInfo = async (req, res) => {
    const user = await User.findById(req.params.id);

    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
};

export const createUser = async (req, res) => {
    // console.log('req.body:', req.body);

    const user = new User(req.body);
    const saved = await user.save();

    res.status(201).json(saved);
};


export const updateUser = async  (req, res)=>{
  const {id} = req.params;

try{
const updatedUser = await User.findByIdAndUpdate(id, req.body, { new :true});
if(!updatedUser){
  return res.status(404).send("user not found")
}
res.json(updatedUser)
}catch(err){
res.status(500).send("server error")
}


}

