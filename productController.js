const path=require("path");
const getProducts= (req,res)=>{
  res.sendFile(path.join(__dirname ,"..","views","product.html"))
}
const getProductsById=(req,res)=>{
    const { id }=req.params;
    res.send(`Fetching product with ID:${id}`);
}
 const postProduct=(req,res)=>{
    res.send("Adding a new product");
}
const editProduct=(req,res)=>{
    res.send("Put request called");
}
const deleteproduct=(req,res)=>{
    res.send("Delete request called");
}

module.exports={
    getProducts,
    getProductsById,
    postProduct,
    editProduct,
    deleteproduct
};