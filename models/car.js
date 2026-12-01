// import mongoose to define the schema for MongoDB
const {default: mongoose, Collection } = require('mongoose');

//defining the schema for car documents stored in database
let carModel= mongoose.Schema(
    {
        // car name, year, engine type, price and description(notes)
        name:String, 
        year:String,
        engine:String,
        price:String,
        description:String,
        
    },
    // map model to the cars collection inside the database
    {   
        collection: "cars"
    }
);
// export the mongoose model for routes
module.exports=mongoose.model('car', carModel)

