let mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/Pizzeria')
    .then((res) => console.log("Mongo DB Connected"))
    .catch((err) => console.log(err));
// mongodb://localhost:27017/