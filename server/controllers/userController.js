const User = require("../models/User");  

// Get all users
const getUsers = async (req, res) => {
  try {                                                      //error varan satatha olla code
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {                                         //error vannal what to do
    res.status(500).json({ message: error.message });
  }
};

// Create a user
const createUser = async (req, res) => {
  const { input } = req.body;
  try {
    const newUser = new User({ input,isCom:false });
    await newUser.save();
    res.status(201).json(newUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update a user
const updateUser = async (req, res) => {
  const {id } = req.params;
  const { edit } = req.body;
  console.log(id)
  console.log(edit)

  try {
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { input:edit },
      { new: true }
    );                                //try code error aayal catch athu stop aakathe below code execute aakum
    res.status(200).json(updatedUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete a user
const deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    await User.findByIdAndDelete(id);
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//Recheck user

const recheckUser=async(req,res)=>{
   const {id}=req.params;
   const {isCom}=req.body;

   try{
const users=await User.findByIdAndUpdate(
  id,
  {isCom:!isCom},
  {new:true}
)
res.status(200).json(users)
  }
   catch(error){
    res.status(500).json({message:error.message});
   }
}


const pcaUsesr=async(req,res)=>{
  const {id}=req.params

  try{
    let users;
   if(id=="pending"){
     users=await User.find({isCom:false})
   }
   else if(id=="complete"){
   users=await User.find({isCom:true})
   }
   else {
   users=await User.find()
   }
   res.json(users)
}
catch(error){
  res.json({message:error.message})
}
}


module.exports = {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
  recheckUser,
  pcaUsesr,
};