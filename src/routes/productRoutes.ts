import express from 'express';
import { ProductController } from '../controllers/productController';
import { authenticateToken } from '../middlewares/authMiddleware';

const productRouter = express.Router();
const controller = new ProductController();

productRouter.post('/new-product', authenticateToken, controller.newProduct.bind(controller));
productRouter.delete('/delete-product/:id', authenticateToken, controller.deleteProduct.bind(controller));
productRouter.get('/products-list', authenticateToken, controller.getAllProducts.bind(controller));
productRouter.get('/product/:id', authenticateToken, controller.getProductById.bind(controller));
productRouter.put('/update-product/:id', authenticateToken, controller.updateProduct.bind(controller));

export default productRouter;