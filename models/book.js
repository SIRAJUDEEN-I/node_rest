const mongoose = require('mongoose')




const bookSchema = mongoose.Schema({
    title:{
        type:String,
        required:[true,'book title is required'],
        trim:true,
        maxLength:[100,'Boook tittle cannot be more than 100']
    },
    author:{
        type:String,
        required:[true,'book author is required'],
        trim:true,
        maxLength:[100,'Boook author cannot be more than 100']
    },
    year:{
        type:Number,
        required:[true,'year is required'],
        min:[1000,'year cannot be in the future'],
        max:[new Date().getFullYear(),'year cannot be future']

    },
    createdAt:{
        type:Date,
        default:Date.now,
    }
})


module.exports = mongoose.model('Book',bookSchema)