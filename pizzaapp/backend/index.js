let {pizza , ingredient , cart , user} = require('./schema');
let express = require('express');
let cors = require('cors')
let pizJson = require('./pizza.json');
let ingJson = require('./ingredients.json');

let app = express();
app.use(express.json());
app.use(cors());

app.listen(7000,(err ) => {
    if(err) {
        console.error("Error in connection : ",err);
    }
    else {
      console.log("Connection Success!!");
      // pizza.insertMany(pizJson)
      //.then(() => console.log("Pizza data inserted!!"))
      // .catch((err) => console.error(err));

      // ingredient.insertMany(ingJson)
      // .then(() => console.log("Ingredients data inserted!!"))
      //inex.js.catch((err) => console.error(err));
    };
})

app.get('/getPizza',(req , res) => {
    pizza.find()
    .then((result) => res.json(result))
    .catch((err) => res.json(err));
})

app.get('/getIngredients' , (req , res) => {
    ingredient.find()
    .then((result) => res.json(result))
    .catch((err) => res.json(err));
})

app.get('/getcart' , (req , res) => {
    cart.find()
    .then((result) => res.json(result))
    .catch((err) => res.json(err));
})

app.post('/signup',(req , res) => {
  const log = new user({
    name : req.body.name,
    pass : req.body.pass,
    mail : req.body.mail
  });
  log.save()
  .then((result) => res.json(result))
  .catch((err) => res.json(err))
})

app.post('/login',(req , res) => {
  const {name , pass} = req.body;
  user.findOne({name : name})
  .then((result) => res.json(result))
  .catch((err) => res.json(err))
})

app.post('/addCart' ,async (req , res) => {
    try {
    const { id } = req.body;
    if (!id) return res.status(400).json({ message: 'Pizza ID is required' });

    // Find the pizza by id from your pizza collection
    const pizza1 = await pizza.findById(id);
    if (!pizza1) return res.status(404).json({ message: 'Pizza not found' });

    // Check if pizza already exists in the cart
    const existingCartItem = await cart.findOne({ name: pizza1.name });
    if (existingCartItem) {
      // If yes, increment quantity
      existingCartItem.quantity += 1;
      await existingCartItem.save();
      return res.status(200).json({ message: 'Cart updated', item: existingCartItem });
    }

    // Otherwise, add new cart item
    const newCartItem = new cart({
      name: pizza1.name,
      price: pizza1.price,
      topping : pizza1.topping,
      quantity: 1,
      image : pizza1.image
    });
    await newCartItem.save();

    res.status(201).json({ message: 'Added to cart', item: newCartItem });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
})

app.post('/buildcart',(req , res) => {
  const newCartItem = new cart({
    name : 'Coustomized Pizza',
    price : req.body.total,
    topping : req.body.toppings,
    quantity : 1,
    image : 'https://thumb1.shutterstock.com/image-photo/stock-photo-hot-pizza-with-pepperoni-sausage-on-a-dark-background-with-copy-space-pizza-with-mushrooms-450w-770556520.jpg'
  })
  newCartItem.save()
   .then(() => res.json("Item added"))
   .catch((err) => res.json(err));
})

app.delete('/removeFromCart/:id' , (req , res) => {
    cart.findByIdAndDelete(req.params.id)
    .then((result) => res.json({item : result}))
    .catch((err) => res.json(err));
})