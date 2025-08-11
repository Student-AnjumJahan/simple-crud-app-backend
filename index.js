const express = require ("express")
const mongoose = require("mongoose");
const Product = require("./models/product.mode");
const productRoute = require("./routes/product.route.js");

//middleware
const app = express();
app.use(express.json());

// routes
app.use("/api/products", productRoute);


app.get("/", (req, res) => {
    res.send("HEYYY!! again2.0")
})




// app.post("/api/products", async(req, res) => {
//     try{
//         const product = await Product.create(req.body);
//         res.status(200).json(product);
//     }catch(error){
//         console.log(error);
//         res.status(500).json({message: error.message});
//     }
// })

// app.get("/api/products", async(req, res) => {
//     try{
//         const product = await Product.find();
//         res.status(200).json(product);
//     }catch(error){
//         console.log(error);
//         res.status(500).json({message: error.message});
//     }
// })

// app.get("/api/products/:id", async(req, res) => {
//     try{
//         const {id} = req.params;
//         const product = await Product.findById(id);
//         res.status(200).json(product);
//     }catch(error){
//         console.log(error);
//         res.status(500).json({message: error.message});
//     }
// })

// app.put("/api/products/:id", async(req, res) => {
//     try{
//         const {id} = req.params;
//         const product = await Product.findByIdAndUpdate(id, req.body);
//         if(!product){
//             return res.status(404).json({message: "Product not found"})
//         }
//         const updatedProduct = await Product.findById(id)
//         res.status(200).json(updatedProduct);
//     }catch(error){
//         console.log(error);
//         res.status(500).json({message: error.message});
//     }
// })

// app.delete("/api/products/:id", async(req, res) => {
//     try{
//         const {id} = req.params;
//         const product = await Product.findByIdAndDelete(id);
//         if(!product){
//             return res.status(404).json({message: "Product not found"})
//         }
//         const deletedProduct = await Product.findById(id)
//         res.status(200).json(deletedProduct);
//     }catch(error){
//         console.log(error);
//         res.status(500).json({message: error.message});
//     }
// })











const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
})


mongoose.connect("mongodb+srv://anjum_jahan:Anjum%402002@cluster0.syqq6u3.mongodb.net/Node-API?retryWrites=true&w=majority&appName=Cluster0")
.then(() => {
    console.log("Connect to database")
})
.catch(() => {
    console.log("Connectoin failed")
})

// mongodb+srv://anjum_jahan:<db_password>@cluster0.syqq6u3.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
// Anjum%402003