# ♻️ Circular Economy and Reuse Marketplace

## Project Overview

The Circular Economy and Reuse Marketplace is a web-based application
that allows users to buy and sell used products. Its main aim is to
encourage product reuse, reduce waste, and promote sustainable living.

Many people throw away products that are still in good condition. This
platform connects people who want to sell unwanted products with people
who need affordable second-hand products.

The application is developed using the MERN stack: MongoDB, Express.js,
React.js, and Node.js.

## Objectives

-   Encourage the reuse of used products.
-   Reduce unnecessary product waste.
-   Provide an affordable marketplace for second-hand products.
-   Connect buyers and sellers.
-   Promote sustainable living.

## Main Modules

### 1. Home Page
changes
-   Display the project introduction.
-   Show available products.
-   Display product categories.
-   Provide a product search option.
-   Show Buy and Sell options.
-   Provide links to Login and Registration.

### 2. Login and Registration

-   Allow new users to create accounts.
-   Allow existing users to log in.
-   Store user details.
-   Provide user profile management.
-   Allow users to log out.

### 3. Product Listing

-   Allow users to add new products.
-   Upload product images.
-   Enter product name and description.
-   Select a product category.
-   Enter the product price.
-   Select the product condition.
-   Allow users to edit and delete their own listings.
-   Provide product search and filtering.

### 4. Buy, Sell and Payment

-   Allow users to buy used products.
-   Allow users to sell unwanted products.
-   Display product prices and details.
-   Add products to a shopping cart.
-   Calculate the total amount.
-   Provide payment options.
-   Display payment confirmation after a successful payment.

### 5. Request Management

-   View sent and received purchase requests.
-   Manage purchase requests.
-   Accept or reject requests.
-   Track request status.
-   View purchase history.

## Product Categories

-   Electronics
-   Books
-   Clothes
-   Furniture
-   Home Appliances
-   Toys
-   Sports Equipment

## Technology Stack

  Technology                 Purpose
  -------------------------- --------------------------------------
  React.js                   Frontend development
  HTML, CSS and JavaScript   Structure, styling and functionality
  Node.js                    Backend runtime
  Express.js                 Backend API development
  MongoDB                    Database
  Cloudinary                 Product image storage (if used)
  Git and GitHub             Version control and collaboration

## Database Collections

1.  **Users** -- Stores user details and account information.
2.  **Products** -- Stores product names, descriptions, categories,
    prices, conditions and image references.
3.  **Requests** -- Stores purchase requests and their statuses.
4.  **Transactions** -- Stores completed purchase and payment details.

## Project Workflow

1.  A user registers or logs in.
2.  The user views available products on the Home Page.
3.  A seller adds a product with its details and image.
4.  A buyer searches for and selects a product.
5.  The buyer adds the product to the cart or sends a purchase request.
6.  The buyer proceeds to payment.
7.  The application displays payment confirmation after successful
    payment.
8.  Users can view their requests and purchase history.

## Project Structure

``` text
circular-economy-marketplace/
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── styles/
│       ├── App.jsx
│       └── main.jsx
├── backend/
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   └── server.js
├── README.md
└── .gitignore
```

*This is a suggested structure. Update it to match the folders and files
in the actual repository.*

## Installation and Setup

### Prerequisites

-   Node.js and npm
-   MongoDB
-   Git
-   Visual Studio Code or another code editor

### 1. Clone the Repository

``` bash
git clone <your-repository-url>
cd circular-economy-marketplace
```

### 2. Set Up the Backend

``` bash
cd backend
npm install
```

Create a `.env` file in the backend folder and configure the required
environment variables, such as the MongoDB connection string and
application port.

Example:

``` env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Start the backend using the script configured in `package.json`. For
example:

``` bash
npm start
```

### 3. Set Up the Frontend

Open a new terminal:

``` bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in the terminal to view the application.

## Future Enhancements

-   Location-based product search.
-   Product recommendations.
-   Reward points for users.
-   Product condition detection.
-   Environmental impact tracking.

## Expected Outcome

The expected outcome is a user-friendly online marketplace where people
can buy and sell used products, find affordable items, and encourage
product reuse instead of waste.

## Conclusion

The Circular Economy and Reuse Marketplace provides a digital platform
for extending the useful life of products. By connecting buyers and
sellers, it encourages responsible consumption and supports
environmental sustainability.

------------------------------------------------------------------------

**Project Type:** Full-Stack Web Application\
**Domain:** E-Commerce and Sustainability\
**Technology:** MERN Stack
