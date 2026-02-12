import express from 'express';
import { OrderController } from '../controllers/orderController';
import { authenticateToken } from '../middlewares/authMiddleware';

const orderRouter = express.Router();
const controller = new OrderController();

orderRouter.post('/create-order', authenticateToken, controller.createOrder.bind(controller));
orderRouter.get('/all-orders', authenticateToken, controller.getAllOrders.bind(controller));
orderRouter.put("/update-order-state/:id", authenticateToken, controller.updateOrderState.bind(controller));

export default orderRouter;