let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');
const passport = require('passport');
let DB = require('../config/db');


//connect this router to the car model
let Car = require('../models/car');

function requireAuth(req, res, next) {
    if (req.isAuthenticated && req.isAuthenticated()) {
        return next();
    }
    return res.redirect('/login');
}

/* read operation fetch all car documents and renders the list view*/
router.get('/',async(req,res,next) => { 
    try {
        const Carlist = await Car.find();
        res.render('Cars/list', {
            title:'Cars',
            Carlist: Carlist,
            displayName: req.user ? req.user.displayName : ''
        })
    }
    catch(err) {console.log(err);
        res.render('Cars/list', {
            error :'Error on Server',
            displayName: req.user ? req.user.displayName : ''
        })

    }
}) 
/* Create operation render the form for adding a new car to the database */
router.get('/add', requireAuth, async(req,res,next) => {
    try{
        res.render('Cars/add', {
            title:'Add a Car',
            displayName: req.user ? req.user.displayName : ''
        });

        }
        catch(err){
        console.log(err);
        res.render('Cars/list', {
            error :'Error on Server',
            displayName: req.user ? req.user.displayName : ''
        
    })
    }
})

/*Post operation read the submitted form fields, creates a new car document and redirect back to the cars*/
router.post('/add', requireAuth, async(req,res,next) => {
        try{
            let newCar = Car({
                "name":req.body.name,
                "engine":req.body.engine,
                "year":req.body.year,
                "price":req.body.price,
                "description":req.body.description,
                  
            });

            await Car.create(newCar).then(() => {
                res.redirect('/cars')
            });

        }
        catch(err){
        console.log(err);
        res.render('Cars/list', {
            error :'Error on Server',
            displayName: req.user ? req.user.displayName : ''
        
    })
    }

})

/* Update operation find a specific car using its unique id and prefills the edit from for editng */
router.get('/edit/:id', requireAuth, async(req,res,next) => {

    try{
        const id=req.params.id;
        const carToEdit = await Car.findById(id);
        res.render('Cars/edit', {
            title:'Edit Car',
            Car: carToEdit,
            displayName: req.user ? req.user.displayName : ''
            }
        )

    }
    catch(err){
        console.error(err);
        next(err);
        
    }
})

/*Post operation to update an exisiting car document, uses id to identify the document*/
router.post('/edit/:id', requireAuth, async(req,res,next) => {

    try{
        let id = req.params.id;
        let updatedCar = {
                "name":req.body.name,
                "year":req.body.year,
                "engine":req.body.engine,
                "price":req.body.price,
                "description":req.body.description,
                
        }
        await Car.findByIdAndUpdate(id, updatedCar).then(() => {
            res.redirect('/cars')
        })
    }
    catch(err){
        console.error(err);
        res.render('Cars/list', {
            error:'Error on Server',
            displayName: req.user ? req.user.displayName : ''
        })
    }
})

/* Delete operation, looks for car document by id then removes it and redirects users back to table*/
router.get('/delete/:id', requireAuth, async(req,res,next) => {

    try{
        let id= req.params.id;
        await Car.deleteOne({_id:id}).then(() => {
            res.redirect('/cars')

        })
    }

    catch(err){
        console.error(err);
        res.render('Cars/list', {
            error:'Error on Server',
            displayName: req.user ? req.user.displayName : ''
        })
    }

    
})

module.exports = router;