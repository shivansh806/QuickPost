const mongoose = require('mongoose')

 
function connectDB(){
    mongoose.connect('mongodb://localhost:27017/test1')
    .then(()=>{
        console.log('db connected successfully')
    })
    .catch((err) => {
        console.log(err)
    })
}

module.exports = connectDB