const getCart=(req,res)=>{
    const { id }=req.params;
    res.send("Fetching cart for user with ID:",id);
}
const addCart=(req,res)=>{
    res.send("Adding product to cart for user with ID:",req.params);
}
module.exports={
    getCart,
    addCart
}