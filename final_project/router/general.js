const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req,res) => {
  //Write your code here
 // Register a new user

    const username = req.body.username;
    const password = req.body.password;

    // Check if both username and password are provided
    if (username && password) {
        // Check if the user does not already exist
        if (!isValid(username)) {
            // Add the new user to the users array
            users.push({"username": username, "password": password});
            return res.status(200).json({message: "User successfully registered. Now you can login"});
        } else {
            return res.status(404).json({message: "User already exists!"});
        }
    }
    // Return error if username or password is missing
    return res.status(404).json({message: "Unable to register user."});


});

// Get the book list available in the shop
public_users.get('/', function (req, res) {
    const getBooks = new Promise((resolve, reject) => {
      if (books) {
        resolve(books);
      } else {
        reject("No books available");
      }
    });
  
    getBooks
      .then((bookList) => res.status(200).send(JSON.stringify(bookList, null, 4)))
      .catch((error) => res.status(500).json({ message: error }));
  });

// Get book details based on ISBN
// Get book details based on ISBN (Task 11)
public_users.get('/isbn/:isbn', function (req, res) {
    const isbn = req.params.isbn;
  
    const getBookByISBN = new Promise((resolve, reject) => {
      if (books[isbn]) {
        resolve(books[isbn]);
      } else {
        reject("Book not found");
      }
    });
  
    getBookByISBN
      .then((book) => res.status(200).send(JSON.stringify(book, null, 4)))
      .catch((error) => res.status(404).json({ message: error }));
  });
  
// Get book details based on author
public_users.get('/author/:author', function (req, res) {
    const author = req.params.author;
  
    const getBooksByAuthor = new Promise((resolve, reject) => {
      let matchingBooks = [];
      const bookKeys = Object.keys(books);
  
      for (const book of bookKeys) {
        if (books[book].author === author) {
          matchingBooks.push(books[book]);
        }
      }
  
      if (matchingBooks.length > 0) {
        resolve(matchingBooks);
      } else {
        reject("Author not found");
      }
    });
  
    getBooksByAuthor
      .then((matchingBooks) => res.status(200).send(JSON.stringify(matchingBooks, null, 4)))
      .catch((error) => res.status(404).json({ message: error }));
  });

// Get all books based on title
public_users.get('/title/:title', function (req, res) {
    const title = req.params.title;
  
    const getBooksByTitle = new Promise((resolve, reject) => {
      let matchingBooks = [];
      const bookKeys = Object.keys(books);
  
      for (const book of bookKeys) {
        if (books[book].title === title) {
          matchingBooks.push(books[book]);
        }
      }
  
      if (matchingBooks.length > 0) {
        resolve(matchingBooks);
      } else {
        reject("Title not found");
      }
    });
  
    getBooksByTitle
      .then((matchingBooks) => res.status(200).send(JSON.stringify(matchingBooks, null, 4)))
      .catch((error) => res.status(404).json({ message: error }));
  });

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
  //Write your code here
  const isbn = req.params.isbn;

  if (books[isbn]) {
    return res.status(200).json(books[isbn].reviews);
  } else {
    return res.status(404).json({ message: "Book not found" });
  }
});

module.exports.general = public_users;
