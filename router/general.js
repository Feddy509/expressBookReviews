const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();
const axios = require('axios');


public_users.post("/register", (req,res) => {
  //Write your code here
    const username = req.body.username;
    const password = req.body.password;

    // Vérifier si username et password sont fournis
    if (!username || !password) {
        return res.status(404).json({ message: "Username or password missing" });
    }

    // Vérifier si l'utilisateur existe déjà
    if (!isValid(username)) {
        users.push({ username: username, password: password });
        return res.status(200).json({ message: "User successfully registered. Now you can login" });
    } else {
        return res.status(404).json({ message: "User already exists!" });
    }


});

// Get the book list available in the shop
public_users.get('/async/books', function(req, res){

    axios.get("http://localhost:5000/books")

    .then((response) => {
        res.send(response.data);
    })

    .catch((error) => {
        res.status(500).send(error.message);
    });

});

// Get book details based on ISBN
public_users.get('/async/isbn/:isbn', async function(req, res){

    const isbn = req.params.isbn;

    try{

        const response = await axios.get(`http://localhost:5000/isbn/${isbn}`);

        res.send(response.data);

    }catch(error){

        res.status(500).send(error.message);

    }

});

// Get book details based on author
public_users.get('/async/author/:author', async function(req, res){

    const author = req.params.author;

    try{

        const response = await axios.get(`http://localhost:5000/author/${author}`);

        res.send(response.data);

    }catch(error){

        res.status(500).send(error.message);

    }

});

// Get all books based on title
public_users.get('/async/title/:title', async function(req, res){

    const title = req.params.title;

    try{

        const response = await axios.get(`http://localhost:5000/title/${title}`);

        res.send(response.data);

    }catch(error){

        res.status(500).send(error.message);

    }

});


//  Get book review
public_users.get('/review/:isbn',function (req, res) {
  //Write your code here
  const isbn = req.params.isbn;

  const book = books[isbn];

  if(book){
      return res.status(200).json(book.reviews);
  }else{
      return res.status(404).json({message: "Book not found"});
  }
});

module.exports.general = public_users;
