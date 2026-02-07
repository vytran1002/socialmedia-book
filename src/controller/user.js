const User = require('../models/user');

const createUser = async (req, res) => {
    try {
        const { username, email } = req.body;
      const isExits = await User.findOne({ email });
      if (isExits) {
        return res.status(400).json({ message: 'User already exists' });
      }

      const newUser = new User({ username, email });

      const savedUser = await newUser.save();
      res.status(201).json({ user: savedUser });
    } catch (error) {
        res.status(500).json({ message: 'Error creating user', error });
    }
};

module.exports = {
    createUser
};