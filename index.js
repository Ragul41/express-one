const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());


mongoose.connect('mongodb://localhost:27017/mini-ecomerce')
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));


const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
  ratings: Number,
  images: [{ image: String }],
  category: String,
  seller: String,
  stock: Number
});

// Explicitly set collection name -> "products"
const Product = mongoose.model("Product", productSchema, "products");

app.get('/products', async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.post('/products',async(req,res)=>{
    try{
        const newproduct= new Product(req.body);
        await newproduct.save();
        res.status(201).json({
            message:"Product added successfully",
            product: newproduct
        });
    }
    catch(err){
        res.status(400).json({error:err.message});
    }

});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});