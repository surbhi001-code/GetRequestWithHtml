const express=require("express");
const app=express();
const PORT=1000;
const usersRoutes=require('./routes/users.js');
const productRoutes=require('./routes/products.js');
const cartRoutes=require('./routes/cart.js');
 
app.use('/api/users',usersRoutes);
app.use('/api/products',productRoutes);
app.use('/api/cart',cartRoutes);


app.listen(PORT,()=>{
    console.log("Server is started at:",PORT);
})