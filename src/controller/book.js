// const Book = require('../models/book');

// // Create Book
// const createBook = async (req, res) => {
//     try {
//         const { title, description, author, publishYear, genre } = req.body;
//         const newBook = new Book({ title, description, author, publishYear, genre });
//         const savedBook = await newBook.save();
//         await savedBook.populate('author');
//         res.status(201).json({ book: savedBook });
//     } catch (error) {
//         res.status(500).json({ message: 'Error creating book', error });
//     }
// };

// // Get all Books
// const getAllBooks = async (req, res) => {
//     try {
//         const books = await Book.find().populate('author');
//         res.status(200).json({ books });
//     } catch (error) {
//         res.status(500).json({ message: 'Error fetching books', error });
//     }
// };

// // Get Book by ID
// const getBookById = async (req, res) => {
//     try {
//         const book = await Book.findById(req.params.id).populate('author');
//         if (!book) {
//             return res.status(404).json({ message: 'Book not found' });
//         }
//         res.status(200).json({ book });
//     } catch (error) {
//         res.status(500).json({ message: 'Error fetching book', error });
//     }
// };

// // Update Book
// const updateBook = async (req, res) => {
//     try {
//         const { title, description, author, publishYear, genre } = req.body;
//         const book = await Book.findByIdAndUpdate(
//             req.params.id,
//             { title, description, author, publishYear, genre },
//             { new: true }
//         ).populate('author');
//         if (!book) {
//             return res.status(404).json({ message: 'Book not found' });
//         }
//         res.status(200).json({ book });
//     } catch (error) {
//         res.status(500).json({ message: 'Error updating book', error });
//     }
// };

// // Delete Book
// const deleteBook = async (req, res) => {
//     try {
//         const book = await Book.findByIdAndDelete(req.params.id);
//         if (!book) {
//             return res.status(404).json({ message: 'Book not found' });
//         }
//         res.status(200).json({ message: 'Book deleted successfully' });
//     } catch (error) {
//         res.status(500).json({ message: 'Error deleting book', error });
//     }
// };

// module.exports = {
//     createBook,
//     getAllBooks,
//     getBookById,
//     updateBook,
//     deleteBook
// };
