import { Request, Response } from "express";
import { OrderBusinessLogic } from "../businessLogic/order";

export class OrderController {
    private orderBL = new OrderBusinessLogic();

    async createOrder(req: Request, res: Response): Promise<void> {
        try {
            const order = await this.orderBL.createOrder(req.body);
            res.status(200).json(order);
        } catch (error: any) {
            res.status(400).json({ message: error.message });
        }
    }

    async getAllOrders(req: Request, res: Response): Promise<void> {
        try {
            const orders = await this.orderBL.getAllOrders();
            res.status(200).json(orders);
        } catch (error: any) {
            res.status(500).json({ message: error.message });
        }
    }

    async updateOrderState(req: Request, res: Response): Promise<void> {
        try {
            const id = parseInt(req.params.id);
            const { idEstado } = req.body;

            if (!idEstado) {
                res.status(400).json({ mensaje: "El campo idEstado es obligatorio." });
                return;
            }

            const updatedOrder = await this.orderBL.updateOrderState(id, idEstado);
            if (!updatedOrder) {
                res.status(404).json({ mensaje: "Pedido no encontrado." });
                return;
            }

            res.status(200).json(updatedOrder);
        } catch (error: any) {
            res.status(400).json({ mensaje: error.message });
        }
    }
}
