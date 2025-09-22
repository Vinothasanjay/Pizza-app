let mongoose = require('mongoose');
require('./db');

const pizzaSchema = new mongoose.Schema({
    id : String,
    type : String,
    price : Number,
    name : String,
    image : String,
    description : String,
    ingredients : Array,
    topping : Array
})

const ingredientSchema = new mongoose.Schema({
    id : Number,
    tname : String,
    price : Number,
    image : String
})

const userSchema = new mongoose.Schema({
  name : {type : String , required : true},
  pass : {type : String , required : true},
  mail : {type : String , required : true}
})

const cartSchema = new mongoose.Schema({
  name: String,
  price: Number,
  topping : Array,
  quantity: { type: Number, default: 1 },
  image : String
});

let pizza = mongoose.model("pizza" , pizzaSchema);
let ingredient = mongoose.model("ingredient" , ingredientSchema);
let cart = mongoose.model('cart', cartSchema);
let user = mongoose.model('user' , userSchema);
module.exports = {pizza , ingredient , cart ,user };