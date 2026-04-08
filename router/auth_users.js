const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("./booksdb.js");
const regd_users = express.Router();

let users = [];

const isValid = (username) => { 
    let userswithsamename = users.filter((user) => user.username === username);
    return userswithsamename.length > 0;
}

const authenticatedUser = (username, password) => {
    let validusers = users.filter((user) => user.username === username && user.password === password);
    return validusers.length > 0;
}

// Tâche 7: Login
regd_users.post("/login", (req,res) => {
  const { username, password } = req.body;
  if (!username || !password) {
      return res.status(404).json({message: "Error logging in"});
  }
  if (authenticatedUser(username, password)) {
    let accessToken = jwt.sign({ data: password }, 'access', { expiresIn: 60 * 60 });
    req.session.authorization = { accessToken, username };
    return res.status(200).send({message: "User successfully logged in"});
  } else {
    return res.status(208).json({message: "Invalid Login. Check username and password"});
  }
});

// Tâche 9: Add/Modify a book review
regd_users.put("/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const review = req.query.review;
  const username = req.session.authorization.username;
  if (books[isbn]) {
      books[isbn].reviews[username] = review;
      return res.status(200).json({
          message: `The review for the book with ISBN ${isbn} has been added/updated.`,
          reviews: books[isbn].reviews
      });
  }
  res.status(404).json({message: "Book not found"});
});

// Tâche 10: Delete a book review
// Nan auth_users.js, asire w wout la ekri konsa:
regd_users.delete("/:isbn", (req, res) => {
  const isbn = req.params.isbn;
  const username = req.session.authorization.username;

  if (books[isbn]) {
      let book = books[isbn];
      if (book.reviews[username]) {
          delete book.reviews[username];
          return res.status(200).json({
              message: `Reviews for the ISBN ${isbn} posted by the user ${username} deleted.`
          });
      } else {
          return res.status(404).json({message: "Review not found for this user"});
      }
  }
  return res.status(404).json({message: "Book not found"});
});

module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;
