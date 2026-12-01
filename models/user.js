let mongoose = require('mongoose');
const { transformAuthInfor } = require('passport');
let passportLocalMongoose = require('passport-local-mongoose').default || require('passport-local-mongoose');
const { MissingPasswordError } = require('passport-local-mongoose/dist/lib/errors');
let User = mongoose.Schema({
    username:
    {
        type:String,
        default:"",
        trim:true,
        required:'Username is required'

    },
    password:
    {
        type:String,
        default:null
    },
    displayName:{
        type:String,
        default:"",
        trim:true,
        required:'Display name is required'

    },
    googleId:{
        type:String,
        default:null
    },
    githubId:{
        type:String,
        default:null
    },
    created:{
        type:Date,
        default:"Date.now"
      
    },
    updated:{
        type:Date,
        default:"Date.now"

    },

    email:{
        type:String,
        default:"",
        trim:true
    },


},
{
    collection:'user'
})

let options = ({MissingPasswordError:'Wrong/Missing Password'});
User.plugin(passportLocalMongoose,options);
module.exports.User=mongoose.model('User' , User);