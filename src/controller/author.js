// const Author = require('../models/author');

// // Create author
// const createAuthor = async (req, res) => {
//   try {
//     const { name, email, bio, dateOfBirth, nationality } = req.body;

//     if (!name || !email) {
//       return res.status(400).json({ message: 'Name and email are required' });
//     }

//     const author = new Author({
//       name,
//       email,
//       bio,
//       dateOfBirth,
//       nationality
//     });

//     await author.save();
//     res.status(201).json({ message: 'Author created successfully', data: author });
//   } catch (error) {
//     res.status(500).json({ message: 'Error creating author', error: error.message });
//   }
// };

// // Get all authors
// const getAllAuthors = async (req, res) => {
//   try {
//     const authors = await Author.find();
//     res.status(200).json({ message: 'Authors retrieved successfully', data: authors });
//   } catch (error) {
//     res.status(500).json({ message: 'Error retrieving authors', error: error.message });
//   }
// };

// // Get author by ID
// const getAuthorById = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const author = await Author.findById(id);

//     if (!author) {
//       return res.status(404).json({ message: 'Author not found' });
//     }

//     res.status(200).json({ message: 'Author retrieved successfully', data: author });
//   } catch (error) {
//     res.status(500).json({ message: 'Error retrieving author', error: error.message });
//   }
// };

// // Update author
// const updateAuthor = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { name, email, bio, dateOfBirth, nationality } = req.body;

//     const author = await Author.findByIdAndUpdate(
//       id,
//       {
//         name,
//         email,
//         bio,
//         dateOfBirth,
//         nationality,
//         updatedAt: new Date()
//       },
//       { new: true, runValidators: true }
//     );

//     if (!author) {
//       return res.status(404).json({ message: 'Author not found' });
//     }

//     res.status(200).json({ message: 'Author updated successfully', data: author });
//   } catch (error) {
//     res.status(500).json({ message: 'Error updating author', error: error.message });
//   }
// };

// // Delete author
// const deleteAuthor = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const author = await Author.findByIdAndDelete(id);

//     if (!author) {
//       return res.status(404).json({ message: 'Author not found' });
//     }

//     res.status(200).json({ message: 'Author deleted successfully', data: author });
//   } catch (error) {
//     res.status(500).json({ message: 'Error deleting author', error: error.message });
//   }
// };

// module.exports = {
//   createAuthor,
//   getAllAuthors,
//   getAuthorById,
//   updateAuthor,
//   deleteAuthor
// };
