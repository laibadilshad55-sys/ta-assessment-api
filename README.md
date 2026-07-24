# TechAbout Assessment API

A backend assessment management system developed for the TechAbout technical assessment. This API enables candidates to access and submit assessments while allowing reviewers to securely manage submissions, evaluate candidates, and provide feedback.

## Features

- Candidate assessment access using private tokens
- Candidate assessment submission system
- Reviewer authentication with JWT
- Secure reviewer dashboard
- View candidate submissions
- Review and evaluate candidate assessments
- Validation for API requests
- Database integration using Sequelize ORM
- Swagger API documentation
- Role-based authentication support

## Technologies Used

- Node.js
- Express.js
- MySQL
- Sequelize ORM
- JWT Authentication
- Swagger / OpenAPI
- Express Validator
- dotenv

## API Documentation

Swagger documentation is available at:
http://localhost:5001/api-docs

## Project Structure


src/
├── controllers/
├── routes/
├── middleware/
├── services/
├── validators/
├── config/
├── swagger.js
├── app.js
└── server.js


## Setup Instructions

1. Clone the repository

git clone https://github.com/laibadilshad55-sys/ta-assessment-api.git
Install dependencies
npm install
Configure environment variables

Create a .env file and add required configurations.

Run database migrations
npx sequelize-cli db:migrate
Start the server
npm start

The API will run on:

http://localhost:5001

Authentication

Protected reviewer endpoints require a JWT Bearer token.

Add the token in Swagger's Authorize section:

Bearer <your_token>

Author
Laiba Dilshad
