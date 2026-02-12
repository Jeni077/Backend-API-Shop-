import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { User } from "./userEntity";

@Entity({ name: "Pedidos" })
export class Order {
    @PrimaryGeneratedColumn({ name: "id_pedido" })
    id_pedido!: number;

    @ManyToOne(() => User)
    @JoinColumn({ name: "id_usuario" })
    id_usuario!: User;

    @Column({ type: "datetime", default: () => "CURRENT_TIMESTAMP" })
    fecha!: Date;

    @Column({ name: "id_estado" })
    id_estado!: number;

    @Column({ type: "decimal", precision: 10, scale: 2, nullable: true })
    total?: number;
}
