import { AppDataSource } from "../config";
import { Order } from "../entities/orderEntity";
import { IOrder } from "../interfaces/order.interface";
import { User } from "../entities/userEntity";

export class OrderBusinessLogic {
    private orderRepo = AppDataSource.getRepository(Order);
    private userRepo = AppDataSource.getRepository(User);

    async createOrder(data: IOrder): Promise<Order> {
        const user = await this.userRepo.findOne({ where: { id_usuario: data.id_usuario } });
        if (!user) {
            throw new Error("Usuario no encontrado");
        }

        const order = this.orderRepo.create({
            id_usuario: user,
            id_estado: 1,
            total: data.total,
        });

        return await this.orderRepo.save(order);
    }

    async getAllOrders(): Promise<Order[]> {
        return await this.orderRepo.find({
            relations: ["id_usuario"],
        });
    }

    async updateOrderState(id: number, idEstado: number): Promise<Order | null> {
        const order = await this.orderRepo.findOne({
            where: { id_pedido: id },
        });

        if (!order) {
            return null;
        }

        order.id_estado = idEstado;

        return await this.orderRepo.save(order);
    }
}
