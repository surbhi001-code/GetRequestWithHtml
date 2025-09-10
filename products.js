const express=require("express");
const router=express.Router();
const productController=require('../controllers/productController');

router.get('/',productController.getProducts);

router.get('/:id',productController.getProductsById);

router.post('/',productController.postProduct);

router.put('/:id',productController.editProduct);

router.delete('/:id',productController.deleteproduct);

module.exports=router;