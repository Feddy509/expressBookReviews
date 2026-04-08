const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();

// Tâche 6: Register
public_users.post("/register", (req,res) => {
  const { username, password } = req.body;
  if (username && password) {
    const exists = users.filter((user) => user.username === username);
    if (exists.length === 0) {
      users.push({"username": username, "password": password});
      return res.status(200).json({message: "Customer successfully registered. Now you can login"});
    } else {
      return res.status(404).json({message: "Customer already exists!"});
    }
  }
  return res.status(404).json({message: "Unable to register customer."});
});

// Tâche 1: Get all books
public_users.get('/', function (req, res) {
  res.send(JSON.stringify(books, null, 4));
});

// Tâche 2: Get book by ISBN
public_users.get('/isbn/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  res.send(books[isbn]);
});
  
// Tâche 3: Get books by author
public_users.get('/author/:author', function (req, res) {
  const author = req.params.author;
  let filtered_books = Object.values(books).filter(book => book.author === author);
  res.send(JSON.stringify({booksbyauthor: filtered_books}, null, 4));
});

// Tâche 4: Get books by title
public_users.get('/title/:title', function (req, res) {
  const title = req.params.title;
  let filtered_books = Object.values(books).filter(book => book.title === title);
  res.send(JSON.stringify({booksbytitle: filtered_books}, null, 4));
});

// Tâche 5: Get book review
public_users.get('/review/:isbn', function (req, res) {
  const isbn = req.params.isbn;
  res.send(JSON.stringify(books[isbn].reviews, null, 4));
});

module.exports.general = public_users;
