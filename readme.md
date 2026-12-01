# Web Application - CarTrack

# Overview
- Using Node.js, ExpressJS, MongoDB, and the EJS templating engine, I created CarTrack, an online car directory that allows users to browse and manage car information.

- With CRUD operations the application provides a centralized location for storing car details including the name, release year, engine price, and description

- Users can view the car directory, submit new car documents, update existing information and delete records through the website.

# Pages and Routing
- Home(/): Landing page introducing CarTrack, explains how to use the application and provides navigation links to the car directory and car submission form

- Car Directory(/cars): Displays the vehicles curretly stored in the MongoDB database in a table.

- Add (/cars/add): Provides a form where users can submit a new car with its name, year, engine, price and a description.

- Edit (/cars/edit/:id): Allows a user to update the information associated with an exisiting vehicle

- Delete(/cars/delete/:id): Removes a selected vehicle document from the database.

# Site Structure 
- app.js: Configures the Express application, EJS view engine, middleware, static asset paths, and database connection.
- db.js: Exports the MongoDB connection URI  using a variable.

- routes/index.js: Defines the home page route and renders the landing page.

- routes/car.js: Handles the car directory and the Create, Read, Update, and Delete operations.

- models/car.js: Defines the Mongoose car schema and connects the application to the cars collection.

- views/: Contains the EJS page templates used to display the website.

- public/: Contains the website's stylesheets, scripts, and images.

# Database
- MongoDB: Used to store vehicle records in a database called carStore.

- Mongoose: Defines the schema for all vehicle documents to be stored in the database. The model has fields for a name, year, engine, price and description.

- Use methods such as find(), create(), findByIdAndUpdate() and deleteOne() to perform CRUD Operations

# Views
- The site uses a shared footer, header and navigation bar across all ejs templates to maintain a constant layout. These can be found in the partials folder.

# Frameworks
- Uses a color scheme created from the image of the 4runner using adobe express color palette generator.
- #16181D 
- #FFFAF4
- #FBF7F2
- #FF8000
# GitHub Repository
- https://github.com/jjnanteza/Assignment-3

# Render Link
- https://cartrack-91vt.onrender.com/ 
