const mongoose =require('mongoose')


const connectToDB = async ()=>{mongoose.connect(
    "mongodb+srv://sirajudeen4300:tG5nJc5HGtejxTgE@cluster0.bhswvoq.mongodb.net/"
  )
  .then(console.log("database connected successfully"))
  .catch((err) =>{
    console.error(err)
    process.exit(1)
});
}


module.exports = connectToDB