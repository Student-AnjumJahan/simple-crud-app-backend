const Product = require("../models/product.mode");

const getProducts = async(req, res) => {
    try{
        const product = await Product.find();
        res.status(200).json(product);
    }catch(error){
        console.log(error);
        res.status(500).json({message: error.message});
    }
}

const postProduct = async(req, res) => {
    try{
        const product = await Product.create(req.body);
        res.status(200).json(product);
    }catch(error){
        console.log(error);
        res.status(500).json({message: error.message});
    }
}

const getSingleProduct = async(req, res) => {
    try{
        const {id} = req.params;
        const product = await Product.findById(id);
        res.status(200).json(product);
    }catch(error){
        console.log(error);
        res.status(500).json({message: error.message});
    }
}



const updateProducts = async(req, res) => {
    try{
        const {id} = req.params;
        const product = await Product.findByIdAndUpdate(id, req.body);
        if(!product){
            return res.status(404).json({message: "Product not found"})
        }
        const updatedProduct = await Product.findById(id)
        res.status(200).json(updatedProduct);
    }catch(error){
        console.log(error);
        res.status(500).json({message: error.message});
    }
}

const deleteProduct = async(req, res) => {
    try{
        const {id} = req.params;
        const product = await Product.findByIdAndDelete(id);
        if(!product){
            return res.status(404).json({message: "Product not found"})
        }
        const deletedProduct = await Product.findById(id)
        res.status(200).json(deletedProduct);
    }catch(error){
        console.log(error);
        res.status(500).json({message: error.message});
    }
}







module.exports = {
    getProducts,
    postProduct,
    getSingleProduct,
    updateProducts,
    deleteProduct
}