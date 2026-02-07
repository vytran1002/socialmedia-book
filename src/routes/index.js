// const express = require('express');
// const router = express.Router();

// const { createUser } = require('../controller/user');
// const { createPost } = require('../controller/post');
// const { 
//   createAuthor, 
//   getAllAuthors, 
//   getAuthorById, 
//   updateAuthor, 
//   deleteAuthor 
// } = require('../controller/author');
// const { 
//   createBook, 
//   getAllBooks, 
//   getBookById, 
//   getBooksByAuthor, 
//   updateBook, 
//   deleteBook 
// } = require('../controller/book');

// // User routes
// router.post('/users', createUser);

// // Post routes
// router.post('/posts', createPost);

// // Author routes
// router.post('/authors', createAuthor);
// router.get('/authors', getAllAuthors);
// router.get('/authors/:id', getAuthorById);
// router.put('/authors/:id', updateAuthor);
// router.delete('/authors/:id', deleteAuthor);

// // Book routes
// router.post('/books', createBook);
// router.get('/books', getAllBooks);
// router.get('/books/:id', getBookById);
// router.get('/authors/:authorId/books', getBooksByAuthor);
// router.put('/books/:id', updateBook);
// router.delete('/books/:id', deleteBook);

// module.exports = router;