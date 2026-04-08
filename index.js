const express = require('express');
const jwt = require('jsonwebtoken');
const session = require('express-session');
const customer_routes = require('./router/auth_users.js').authenticated;
const genl_routes = require('./router/general.js').general;

const app = express();

app.use(express.json());

// RANJE SA A: Mete sesyon an global (retire "/customer" la)
app.use(session({secret:"fingerprint_customer", resave: true, saveUninitialized: true}));

// Middleware auth la kounye a ap ka li req.session san l pa bay erè
app.use("/review/*", function auth(req, res, next){
    if(req.session && req.session.authorization) { // Ajoute req.session tcheke a
        let token = req.session.authorization['accessToken'];
        jwt.verify(token, "access", (err, user) => {
            if(!err) {
                req.user = user;
                next();
            } else {
                return res.status(403).json({message: "User not authenticated"});
            }
        });
    } else {
        return res.status(403).json({message: "User not logged in"});
    }
});
 
const PORT = 5000;

app.use("/customer", customer_routes); // Pou Login/Register
app.use("/review", customer_routes);   // Pou Put/Delete review
app.use("/", genl_routes);             // Pou aksyon piblik

app.listen(PORT, () => console.log("Server is running on port " + PORT));