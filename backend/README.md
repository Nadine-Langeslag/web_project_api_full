# Tripleten web_project_around_express

## Description

This project is a REST API built with Node.js, Express.js, MongoDB, and Mongoose.

The API provides endpoints for managing users and cards. It supports creating, retrieving, updating, and deleting data, as well as adding and removing likes from cards.

The project also includes error handling for invalid requests, missing users or cards, and unexpected server errors.

## Technologies Used

- Node.js
- Express.js
- JavaScript
- MongoDB
- Mongoose
- Nodemon

---

## Installation & Setup

Clone the repository:
https://github.com/Nadine-Langeslag/web_project_around_express.git

cd web_project_around_express
npm install

Make sure MongoDB is running locally.

The project connects to the following local MongoDB database:
mongodb://localhost:27017/aroundb

## Running the Project

Start the server with:
npm start

The server runs on http://localhost:3000.

## For development with Nodemon:

npm run dev

Nodemon automatically restarts the server when changes are made to the project files.

## API Routes

Users
Method Route Description
GET /users Returns all users
GET /users/:userId Returns a specific user by ID
POST /users Creates a new user
PATCH /users/me Updates the current user's profile
PATCH /users/me/avatar Updates the current user's avatar

Cards
Method Route Description
GET /cards Returns all cards
POST /cards Creates a new card
DELETE /cards/:cardId Deletes a card
PUT /cards/:cardId/likes Adds the current user's like to a card
DELETE /cards/:cardId/likes Removes the current user's like from a card

## Error Handling

The API handles several types of errors and returns the appropriate HTTP status codes:

400 Bad Request — Invalid data or an invalid ID was provided.
404 Not Found — The requested user or card could not be found.
500 Internal Server Error — An unexpected server error occurred.
Mongoose errors are checked using error.name to determine the appropriate response.

## Database

The project uses MongoDB as its database and Mongoose as the ODM (Object Data Modeling) library.

User and card data are stored in MongoDB collections and accessed through Mongoose models.

## Project Status

This project is part of the TripleTen Web Development program and demonstrates building a REST API with Express.js and connecting it to a MongoDB database using Mongoose.
